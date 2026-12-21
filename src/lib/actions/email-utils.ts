import { headers } from "next/headers";
import { Resend } from "resend";
import { getSiteContent } from "@/lib/content";
import { buildAutoReplyEmailHtml, buildInquiryEmailHtml } from "@/lib/email-template";

export interface FormActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

export function isHoneypotTriggered(value: unknown): boolean {
  return String(value ?? "").trim().length > 0;
}

export async function isRateLimited(): Promise<boolean> {
  try {
    const hdrs = await headers();
    const ip =
      hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      hdrs.get("x-real-ip")?.trim() ||
      "unknown";
    const now = Date.now();
    const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (recent.length >= RATE_LIMIT_MAX) {
      rateBuckets.set(ip, recent);
      return true;
    }
    recent.push(now);
    rateBuckets.set(ip, recent);
    return false;
  } catch {
    return false;
  }
}

export async function verifyTurnstileToken(token: string | undefined): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secretKey) {
    return process.env.NODE_ENV !== "production";
  }
  if (!token) return false;

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: secretKey, response: token }),
    });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function sendFormEmail(input: {
  recipientType: "advertiser" | "publisher" | "compliance" | "general";
  subject: string;
  heading: string;
  replyTo: string;
  rows: Array<[string, string]>;
  autoReply?: {
    to: string;
    name: string;
    subject: string;
    summary: string;
  };
}): Promise<{ ok: true } | { ok: false; errorMessage: string }> {
  const site = getSiteContent();
  const recipient =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    site.contact.enquiryRecipients[input.recipientType] ||
    site.contact.email;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || `${site.brandName} <no-reply@converzmedia.com>`;

  if (!resendApiKey) {
    return {
      ok: false,
      errorMessage: `Email delivery is not configured yet. Please email us directly at ${site.contact.email}.`,
    };
  }

  try {
    const resend = new Resend(resendApiKey);
    const html = buildInquiryEmailHtml({
      heading: input.heading,
      tagline: `${site.brandName} — ${site.tagline}`,
      rows: input.rows,
    });

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [recipient],
      replyTo: input.replyTo,
      subject: input.subject,
      html,
    });

    if (error) {
      return {
        ok: false,
        errorMessage: `We could not deliver your submission right now. Please email ${site.contact.email}.`,
      };
    }

    if (input.autoReply) {
      await resend.emails
        .send({
          from: fromEmail,
          to: [input.autoReply.to],
          subject: input.autoReply.subject,
          html: buildAutoReplyEmailHtml({
            recipientName: input.autoReply.name,
            summary: input.autoReply.summary,
            contactEmail: site.contact.email,
            brandName: site.brandName,
            tagline: site.tagline,
          }),
        })
        .catch(() => null);
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      errorMessage: `Unexpected error delivering email. Please email ${site.contact.email}.`,
    };
  }
}
