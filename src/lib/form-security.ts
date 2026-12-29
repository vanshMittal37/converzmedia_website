import crypto from "node:crypto";
import type { NextRequest } from "next/server";

export const ALLOWED_TURNSTILE_HOSTNAMES = new Set([
  "converzmedia.com",
  "www.converzmedia.com",
  "converzmediawebsite.vercel.app",
]);

const DEV_LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1"]);

const RATE_COOKIE_NAME = "cm_form_rl";
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes
const TURNSTILE_TIMEOUT_MS = 8000;
const TOKEN_REPLAY_TTL_MS = 10 * 60 * 1000;

interface RateBucket {
  timestamps: number[];
  recentHashes: Array<{ hash: string; at: number }>;
}

interface CookieState {
  ts: number[];
  hashes: Array<{ h: string; t: number }>;
}

// Secondary per-instance defense layer (supplemented by HMAC cookie + optional Upstash Redis)
const memoryBuckets = new Map<string, RateBucket>();
const usedTurnstileTokens = new Map<string, number>();

function cleanupMaps(now: number) {
  if (memoryBuckets.size > 2000) {
    for (const [key, bucket] of memoryBuckets.entries()) {
      const freshTs = bucket.timestamps.filter((t) => now - t < RATE_WINDOW_MS);
      const freshHashes = bucket.recentHashes.filter((h) => now - h.at < DUPLICATE_WINDOW_MS);
      if (freshTs.length === 0 && freshHashes.length === 0) {
        memoryBuckets.delete(key);
      } else {
        memoryBuckets.set(key, { timestamps: freshTs, recentHashes: freshHashes });
      }
    }
  }
  if (usedTurnstileTokens.size > 2000) {
    for (const [hash, exp] of usedTurnstileTokens.entries()) {
      if (now > exp) usedTurnstileTokens.delete(hash);
    }
  }
}

export function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function getSigningSecret(): string {
  const base =
    process.env.TURNSTILE_SECRET_KEY?.trim() ||
    process.env.RESEND_API_KEY?.trim() ||
    "converzmedia-local-dev-rate-limit-key";
  return crypto.createHmac("sha256", base).update("cm-form-security-v1").digest("hex");
}

/**
 * Strips CR, LF, null bytes, and ASCII control characters to prevent email header injection.
 */
export function stripHeaderInjection(value: string, maxLength = 200): string {
  return value
    .replace(/[\r\n\0\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes multi-line user text by stripping null bytes and excessive control characters
 * while preserving readable line breaks.
 */
export function sanitizeMultilineText(value: string, maxLength = 3000): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates and normalizes an email address for Reply-To header safety.
 */
export function normalizeSafeEmail(email: string): string | null {
  const cleaned = stripHeaderInjection(email, 180).toLowerCase();
  if (!cleaned || /[<>,;:\s"'()\\]/.test(cleaned)) {
    return null;
  }
  const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
  return emailRegex.test(cleaned) ? cleaned : null;
}

export function getClientIp(req: NextRequest): string {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp.slice(0, 64);

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }

  return "unknown";
}

export function isAuthorizedHostname(hostname: string | undefined): boolean {
  if (!hostname) return false;
  const normalized = hostname.trim().toLowerCase();
  if (ALLOWED_TURNSTILE_HOSTNAMES.has(normalized)) return true;
  if (process.env.NODE_ENV !== "production" && DEV_LOCAL_HOSTNAMES.has(normalized)) {
    return true;
  }
  return false;
}

/**
 * Basic Origin header guard against cross-site form submissions.
 */
export function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Same-origin or non-browser client; Turnstile still enforced.
  try {
    const url = new URL(origin);
    if (isAuthorizedHostname(url.hostname)) return true;
    const reqHost = req.headers.get("host")?.split(":")[0]?.toLowerCase();
    if (reqHost && url.hostname.toLowerCase() === reqHost) return true;
    return false;
  } catch {
    return false;
  }
}

export async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  label: string
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error(`${label} timed out after ${timeoutMs}ms`));
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export interface TurnstileResult {
  ok: boolean;
  message?: string;
}

/**
 * Verifies a Cloudflare Turnstile token server-side against the Siteverify API.
 * Checks: token presence, replay protection, timeout, success flag, and authorized hostname.
 */
export async function verifyTurnstileToken(input: {
  token?: string;
  remoteIp: string;
}): Promise<TurnstileResult> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secretKey) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        message: "Security verification is temporarily unavailable. Please try again later.",
      };
    }
    return { ok: true };
  }

  const token = (input.token ?? "").trim();
  if (!token || token.length > 4096) {
    return {
      ok: false,
      message: "Please complete the security verification check before submitting.",
    };
  }

  const now = Date.now();
  cleanupMaps(now);

  // Fast local replay check in addition to Cloudflare's native single-use verification.
  const tokenHash = sha256(token);
  const existingExp = usedTurnstileTokens.get(tokenHash);
  if (existingExp && now < existingExp) {
    return {
      ok: false,
      message: "Security verification token has already been used. Please verify again.",
    };
  }

  const formData = new URLSearchParams();
  formData.append("secret", secretKey);
  formData.append("response", token);
  if (input.remoteIp && input.remoteIp !== "unknown") {
    formData.append("remoteip", input.remoteIp);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TURNSTILE_TIMEOUT_MS);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        message: "Security verification could not be completed. Please try again.",
      };
    }

    const data = (await response.json()) as {
      success?: boolean;
      hostname?: string;
      "error-codes"?: string[];
    };

    if (!data.success) {
      const codes = data["error-codes"] ?? [];
      if (codes.includes("timeout-or-duplicate")) {
        return {
          ok: false,
          message: "Security verification expired or was already used. Please verify again.",
        };
      }
      return {
        ok: false,
        message: "Security verification failed. Please complete the check and try again.",
      };
    }

    if (!isAuthorizedHostname(data.hostname)) {
      return {
        ok: false,
        message: "Security verification failed for this domain.",
      };
    }

    usedTurnstileTokens.set(tokenHash, now + TOKEN_REPLAY_TTL_MS);
    return { ok: true };
  } catch {
    return {
      ok: false,
      message: "Security verification timed out. Please try again.",
    };
  } finally {
    clearTimeout(timeout);
  }
}

/* ---------------- Serverless-Compatible Rate Limit & Duplicate Protection ---------------- */

function signPayload(payloadB64: string): string {
  return crypto.createHmac("sha256", getSigningSecret()).update(payloadB64).digest("base64url");
}

function parseSignedCookie(rawCookie: string | undefined, now: number): CookieState {
  const empty: CookieState = { ts: [], hashes: [] };
  if (!rawCookie) return empty;
  const parts = rawCookie.split(".");
  if (parts.length !== 2) return empty;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return empty;

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return empty;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as Partial<CookieState>;
    const ts = Array.isArray(parsed.ts)
      ? parsed.ts.filter((n): n is number => typeof n === "number" && now - n < RATE_WINDOW_MS)
      : [];
    const hashes = Array.isArray(parsed.hashes)
      ? parsed.hashes.filter(
          (item): item is { h: string; t: number } =>
            Boolean(item) &&
            typeof item.h === "string" &&
            typeof item.t === "number" &&
            now - item.t < DUPLICATE_WINDOW_MS
        )
      : [];
    return { ts, hashes };
  } catch {
    return empty;
  }
}

export function buildSignedRateCookieValue(state: CookieState): string {
  const payloadB64 = Buffer.from(JSON.stringify(state), "utf8").toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

async function checkUpstashRateLimit(
  ipHash: string,
  payloadHash: string
): Promise<{ allowed: boolean; reason?: "rate_limit" | "duplicate" } | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    const rateKey = `cm:rl:${ipHash}`;
    const dupKey = `cm:dup:${payloadHash}`;

    const pipelineRes = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["SET", dupKey, "1", "NX", "PX", String(DUPLICATE_WINDOW_MS)],
        ["INCR", rateKey],
        ["PEXPIRE", rateKey, String(RATE_WINDOW_MS), "NX"],
      ]),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!pipelineRes.ok) return null;
    const results = (await pipelineRes.json()) as Array<{ result?: unknown }>;
    const dupSetResult = results[0]?.result;
    const countResult = Number(results[1]?.result ?? 0);

    if (dupSetResult === null) {
      return { allowed: false, reason: "duplicate" };
    }
    if (countResult > MAX_REQUESTS_PER_WINDOW) {
      return { allowed: false, reason: "rate_limit" };
    }
    return { allowed: true };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export interface RateCheckResult {
  allowed: boolean;
  status?: number;
  message?: string;
  cookieName: string;
  cookieValue: string;
  cookieMaxAge: number;
}

/**
 * Checks rate limit and duplicate submissions using:
 * 1) Optional Upstash Redis REST API (global distributed across Vercel regions)
 * 2) HMAC-SHA256 signed HttpOnly cookie (survives serverless cold starts per client)
 * 3) Per-instance in-memory bucket keyed by hashed IP + payload fingerprint
 */
export async function checkRateLimitAndDuplicate(input: {
  req: NextRequest;
  ip: string;
  payloadFingerprint: string;
}): Promise<RateCheckResult> {
  const now = Date.now();
  cleanupMaps(now);

  const ipHash = sha256(`ip:${input.ip}`).slice(0, 24);
  const payloadHash = sha256(`pl:${input.payloadFingerprint}`).slice(0, 32);

  // Layer 1: Optional Upstash Redis for global cross-instance enforcement
  const upstash = await checkUpstashRateLimit(ipHash, payloadHash);
  const cookieState = parseSignedCookie(input.req.cookies.get(RATE_COOKIE_NAME)?.value, now);

  if (upstash && !upstash.allowed) {
    return {
      allowed: false,
      status: upstash.reason === "duplicate" ? 409 : 429,
      message:
        upstash.reason === "duplicate"
          ? "We just received this exact submission. Please wait a couple of minutes before submitting again."
          : "Too many submissions received. Please wait a few minutes and try again.",
      cookieName: RATE_COOKIE_NAME,
      cookieValue: buildSignedRateCookieValue(cookieState),
      cookieMaxAge: Math.floor(RATE_WINDOW_MS / 1000),
    };
  }

  // Layer 2: HMAC-signed HttpOnly cookie check
  if (cookieState.hashes.some((entry) => entry.h === payloadHash)) {
    return {
      allowed: false,
      status: 409,
      message:
        "We just received this exact submission. Please wait a couple of minutes before submitting again.",
      cookieName: RATE_COOKIE_NAME,
      cookieValue: buildSignedRateCookieValue(cookieState),
      cookieMaxAge: Math.floor(RATE_WINDOW_MS / 1000),
    };
  }

  if (cookieState.ts.length >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      status: 429,
      message: "Too many submissions received. Please wait a few minutes and try again.",
      cookieName: RATE_COOKIE_NAME,
      cookieValue: buildSignedRateCookieValue(cookieState),
      cookieMaxAge: Math.floor(RATE_WINDOW_MS / 1000),
    };
  }

  // Layer 3: In-memory per-instance IP bucket check
  const existingMem = memoryBuckets.get(ipHash);
  const memTs = (existingMem?.timestamps ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  const memHashes = (existingMem?.recentHashes ?? []).filter(
    (entry) => now - entry.at < DUPLICATE_WINDOW_MS
  );

  if (memHashes.some((entry) => entry.hash === payloadHash)) {
    return {
      allowed: false,
      status: 409,
      message:
        "We just received this exact submission. Please wait a couple of minutes before submitting again.",
      cookieName: RATE_COOKIE_NAME,
      cookieValue: buildSignedRateCookieValue(cookieState),
      cookieMaxAge: Math.floor(RATE_WINDOW_MS / 1000),
    };
  }

  if (memTs.length >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      status: 429,
      message: "Too many submissions received. Please wait a few minutes and try again.",
      cookieName: RATE_COOKIE_NAME,
      cookieValue: buildSignedRateCookieValue(cookieState),
      cookieMaxAge: Math.floor(RATE_WINDOW_MS / 1000),
    };
  }

  // Record submission attempt across memory + signed cookie
  memTs.push(now);
  memHashes.push({ hash: payloadHash, at: now });
  memoryBuckets.set(ipHash, { timestamps: memTs, recentHashes: memHashes });

  const nextCookieState: CookieState = {
    ts: [...cookieState.ts, now].slice(-MAX_REQUESTS_PER_WINDOW),
    hashes: [...cookieState.hashes, { h: payloadHash, t: now }].slice(-5),
  };

  return {
    allowed: true,
    cookieName: RATE_COOKIE_NAME,
    cookieValue: buildSignedRateCookieValue(nextCookieState),
    cookieMaxAge: Math.floor(RATE_WINDOW_MS / 1000),
  };
}
