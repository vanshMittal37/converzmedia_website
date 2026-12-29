import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { getSiteContent } from "@/lib/content";
import { buildAutoReplyEmailHtml, buildInquiryEmailHtml } from "@/lib/email-template";
import {
  checkRateLimitAndDuplicate,
  getClientIp,
  isAllowedOrigin,
  normalizeSafeEmail,
  sanitizeMultilineText,
  stripHeaderInjection,
  verifyTurnstileToken,
  withTimeout,
} from "@/lib/form-security";
import {
  advertiserInquirySchema,
  contactSubmissionSchema,
  publisherApplicationSchema,
} from "@/lib/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 32 * 1024; // 32 KB
const EMAIL_SEND_TIMEOUT_MS = 10_000;
const WEBHOOK_TIMEOUT_MS = 5_000;

const prelanderSubmissionSchema = z.object({
  slug: z.string().trim().min(1).max(100),
  full_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(40)
    .refine((val) => val.replace(/\D/g, "").length >= 7, "Please enter a valid phone number."),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please agree to the consent terms to submit." }),
  }),
  fax_number: z.string().max(0).optional().or(z.literal("")), // honeypot
  turnstileToken: z.string().optional().or(z.literal("")),
  answers: z.record(z.string().max(100), z.string().max(500)).optional(),
  utmParams: z.record(z.string().max(64), z.string().max(250)).optional(),
});

const requestEnvelopeSchema = z.object({
  formType: z.enum(["contact", "advertiser", "publisher", "prelander"]),
  data: z.record(z.string(), z.unknown()),
});

function methodNotAllowed() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed. Use POST." },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export async function GET() {
  return methodNotAllowed();
}
export async function PUT() {
  return methodNotAllowed();
}
export async function PATCH() {
  return methodNotAllowed();
}
export async function DELETE() {
  return methodNotAllowed();
}

function getServerEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";
  const from =
    stripHeaderInjection(
      process.env.EMAIL_FROM?.trim() || "Converz Media <notifications@converzmedia.com>",
      200
    );
  const rawTo = process.env.EMAIL_TO?.trim() || "partners@converzmedia.com";
  const to = normalizeSafeEmail(rawTo) ?? "partners@converzmedia.com";
  return { apiKey, from, to };
}

function formatSubmissionTimestamp(date: Date): string {
  return date.toLocaleString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZoneName: "short",
  });
}

function attachRateCookie(
  res: NextResponse,
  cookie: { name: string; value: string; maxAge: number }
): NextResponse {
  res.cookies.set(cookie.name, cookie.value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: cookie.maxAge,
  });
  return res;
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json(
      { ok: false, message: "Request origin is not authorized." },
      { status: 403 }
    );
  }

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Unsupported content type. Expected application/json." },
      { status: 415 }
    );
  }

  const rawBody = await req.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request payload is too large." },
      { status: 413 }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const envelope = requestEnvelopeSchema.safeParse(parsedJson);
  if (!envelope.success) {
    return NextResponse.json(
      { ok: false, message: "Invalid submission format." },
      { status: 400 }
    );
  }

  const { formType, data } = envelope.data;
  const ip = getClientIp(req);
  const site = getSiteContent();
  const submittedAt = formatSubmissionTimestamp(new Date());

  // 1. Validate payload schema per form type & detect honeypots silently
  let formName = "";
  let subject = "";
  let heading = "";
  let rows: Array<[string, string]> = [];
  let visitorEmail: string | null = null;
  let visitorName = "";
  let autoReplySummary = "";
  let turnstileToken = "";
  let fingerprintSource = "";
  let prelanderWebhookPayload: Record<string, unknown> | null = null;

  if (formType === "contact") {
    const honeypot = typeof data.website === "string" ? data.website.trim() : "";
    if (honeypot) {
      return NextResponse.json({
        ok: true,
        message: "Thank you for contacting us. We will respond shortly.",
      });
    }

    const parsed = contactSubmissionSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const v = parsed.data;
    const safeEmail = normalizeSafeEmail(v.email);
    if (!safeEmail) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a valid work email address.",
          fieldErrors: { email: ["Please enter a valid work email address."] },
        },
        { status: 400 }
      );
    }

    const typeLabels: Record<typeof v.inquiryType, string> = {
      advertiser: "Advertiser / Lead Buyer",
      publisher: "Publisher / Affiliate",
      compliance: "Quality & Compliance",
      general: "General Inquiry",
    };

    const name = stripHeaderInjection(v.name, 120);
    const company = stripHeaderInjection(v.company, 150);
    const phone = stripHeaderInjection(v.phone || "Not provided", 40);
    const vertical = stripHeaderInjection(v.vertical || "Not specified", 100);
    const message = sanitizeMultilineText(v.message, 3000);

    formName = "Contact Form";
    heading = `New ${typeLabels[v.inquiryType]} Inquiry`;
    subject = stripHeaderInjection(
      `[Converz Media] ${typeLabels[v.inquiryType]}: ${company} (${name})`,
      160
    );
    visitorEmail = safeEmail;
    visitorName = name;
    autoReplySummary =
      "We have received your inquiry and routed it to the appropriate Converz Media team member.";
    turnstileToken = v.turnstileToken ?? "";
    rows = [
      ["Inquiry Type", typeLabels[v.inquiryType]],
      ["Full Name", name],
      ["Company", company],
      ["Work Email", safeEmail],
      ["Phone", phone],
      ["Vertical", vertical],
      ["Message", message],
    ];
    fingerprintSource = `contact|${safeEmail}|${company}|${message.slice(0, 120)}`;
  } else if (formType === "advertiser") {
    const honeypot = typeof data.honeypot === "string" ? data.honeypot.trim() : "";
    if (honeypot) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your advertiser inquiry has been received.",
      });
    }

    const parsed = advertiserInquirySchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const v = parsed.data;
    const safeEmail = normalizeSafeEmail(v.email);
    if (!safeEmail) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a valid work email address.",
          fieldErrors: { email: ["Please enter a valid work email address."] },
        },
        { status: 400 }
      );
    }

    const fullName = stripHeaderInjection(v.fullName, 120);
    const company = stripHeaderInjection(v.company, 150);
    const phone = stripHeaderInjection(v.phone, 40);
    const websiteUrl = stripHeaderInjection(v.websiteUrl, 250);
    const verticals = v.verticals.map((item) => stripHeaderInjection(item, 80)).join(", ");
    const monthlyVolume = stripHeaderInjection(v.monthlyVolume, 100);
    const targetCpl = stripHeaderInjection(v.targetCpl || "Not specified", 80);
    const targetStates = stripHeaderInjection(v.targetStates || "Nationwide US", 200);
    const message = sanitizeMultilineText(v.message, 3000);

    formName = "Advertiser Inquiry Form";
    heading = "New Advertiser CPL Inquiry";
    subject = stripHeaderInjection(
      `[Advertiser Inquiry] ${company} (${verticals})`,
      160
    );
    visitorEmail = safeEmail;
    visitorName = fullName;
    autoReplySummary = `We have received your advertiser campaign inquiry for ${verticals}. Our media team will review your goals and follow up with a focused CPL plan.`;
    turnstileToken = v.turnstileToken ?? "";
    rows = [
      ["Full Name", fullName],
      ["Company", company],
      ["Work Email", safeEmail],
      ["Phone", phone],
      ["Website", websiteUrl],
      ["Target Verticals", verticals],
      ["Monthly Volume", monthlyVolume],
      ["Target CPL", targetCpl],
      ["Target States / Geo", targetStates],
      ["Campaign Goals", message],
    ];
    fingerprintSource = `advertiser|${safeEmail}|${company}|${verticals}|${message.slice(0, 120)}`;
  } else if (formType === "publisher") {
    const honeypot = typeof data.honeypot === "string" ? data.honeypot.trim() : "";
    if (honeypot) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your publisher application has been received.",
      });
    }

    const parsed = publisherApplicationSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const v = parsed.data;
    const safeEmail = normalizeSafeEmail(v.email);
    if (!safeEmail) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a valid email address.",
          fieldErrors: { email: ["Please enter a valid email address."] },
        },
        { status: 400 }
      );
    }

    const name = stripHeaderInjection(v.name, 120);
    const company = stripHeaderInjection(v.company, 150);
    const contactHandle = stripHeaderInjection(v.contactHandle, 100);
    const websiteUrl = stripHeaderInjection(v.websiteUrl, 250);
    const trafficTypes = v.trafficTypes.map((item) => stripHeaderInjection(item, 80)).join(", ");
    const verticals = v.verticals.map((item) => stripHeaderInjection(item, 80)).join(", ");
    const monthlyVolume = stripHeaderInjection(v.monthlyVolume, 100);
    const message = sanitizeMultilineText(v.message, 3000);

    formName = "Publisher Registration Form";
    heading = "New Publisher Application";
    subject = stripHeaderInjection(
      `[Publisher Application] ${company} (${trafficTypes})`,
      160
    );
    visitorEmail = safeEmail;
    visitorName = name;
    autoReplySummary =
      "We have received your publisher partnership application. Our affiliate team will review your traffic sources and reply with onboarding steps.";
    turnstileToken = v.turnstileToken ?? "";
    rows = [
      ["Name", name],
      ["Company / Network", company],
      ["Email", safeEmail],
      ["Phone / Skype / Telegram", contactHandle],
      ["Website / Source URL", websiteUrl],
      ["Traffic Types", trafficTypes],
      ["Target Verticals", verticals],
      ["Monthly Volume", monthlyVolume],
      ["Traffic Details", message],
    ];
    fingerprintSource = `publisher|${safeEmail}|${company}|${trafficTypes}|${message.slice(0, 120)}`;
  } else {
    const honeypot = typeof data.fax_number === "string" ? data.fax_number.trim() : "";
    if (honeypot) {
      return NextResponse.json({
        ok: true,
        message: "Your request has been submitted successfully.",
      });
    }

    const parsed = prelanderSubmissionSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review your details and ensure consent is checked.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const v = parsed.data;
    const safeEmail = normalizeSafeEmail(v.email);
    if (!safeEmail) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a valid email address.",
          fieldErrors: { email: ["Please enter a valid email address."] },
        },
        { status: 400 }
      );
    }

    const slug = stripHeaderInjection(v.slug, 100);
    const fullName = stripHeaderInjection(v.full_name, 120);
    const phone = stripHeaderInjection(v.phone, 40);
    const cleanAnswers: Array<[string, string]> = [];

    if (v.answers) {
      for (const [key, val] of Object.entries(v.answers)) {
        const cleanKey = stripHeaderInjection(key.replace(/_/g, " "), 80);
        const cleanVal = sanitizeMultilineText(val, 500);
        if (cleanKey && cleanVal && !["slug", "fax number", "consent"].includes(cleanKey.toLowerCase())) {
          cleanAnswers.push([cleanKey, cleanVal]);
        }
      }
    }

    if (v.utmParams) {
      for (const [key, val] of Object.entries(v.utmParams)) {
        const cleanKey = stripHeaderInjection(key, 64);
        const cleanVal = stripHeaderInjection(val, 250);
        if (cleanKey && cleanVal) {
          cleanAnswers.push([`Tracking: ${cleanKey}`, cleanVal]);
        }
      }
    }

    formName = `Pre-Lander Lead Form (${slug})`;
    heading = `New Pre-Lander Lead: ${slug}`;
    subject = stripHeaderInjection(`[Pre-Lander Lead] ${slug} - ${fullName}`, 160);
    visitorEmail = safeEmail;
    visitorName = fullName;
    turnstileToken = v.turnstileToken ?? "";
    rows = [
      ["Pre-Lander Funnel", slug],
      ["Full Name", fullName],
      ["Email", safeEmail],
      ["Phone", phone],
      ["TCPA Consent", "Confirmed by user"],
      ...cleanAnswers,
    ];
    fingerprintSource = `prelander|${slug}|${safeEmail}|${phone}`;
    prelanderWebhookPayload = {
      slug,
      full_name: fullName,
      email: safeEmail,
      phone,
      consent: true,
      submittedAt,
      answers: Object.fromEntries(cleanAnswers),
    };
  }

  // 2. Verify Cloudflare Turnstile token server-side
  const turnstileResult = await verifyTurnstileToken({
    token: turnstileToken,
    remoteIp: ip,
  });

  if (!turnstileResult.ok) {
    return NextResponse.json(
      { ok: false, message: turnstileResult.message ?? "Security verification failed." },
      { status: 400 }
    );
  }

  // 3. Enforce serverless-compatible rate limit & duplicate protection
  const rateCheck = await checkRateLimitAndDuplicate({
    req,
    ip,
    payloadFingerprint: fingerprintSource,
  });

  const cookieInfo = {
    name: rateCheck.cookieName,
    value: rateCheck.cookieValue,
    maxAge: rateCheck.cookieMaxAge,
  };

  if (!rateCheck.allowed) {
    const res = NextResponse.json(
      { ok: false, message: rateCheck.message ?? "Too many requests. Please try again later." },
      { status: rateCheck.status ?? 429 }
    );
    return attachRateCookie(res, cookieInfo);
  }

  // 4. Send email via Resend with strict server-controlled sender/recipient
  const { apiKey, from, to } = getServerEmailConfig();
  if (!apiKey) {
    const res = NextResponse.json(
      {
        ok: false,
        message:
          "Our email service is temporarily unavailable. Please email us directly at partners@converzmedia.com.",
      },
      { status: 503 }
    );
    return attachRateCookie(res, cookieInfo);
  }

  const resend = new Resend(apiKey);
  const html = buildInquiryEmailHtml({
    heading,
    tagline: site.tagline,
    formName,
    submittedAt,
    rows,
  });

  try {
    const { error } = await withTimeout(
      resend.emails.send({
        from,
        to: [to],
        replyTo: visitorEmail,
        subject,
        html,
      }),
      EMAIL_SEND_TIMEOUT_MS,
      "Resend email send"
    );

    if (error) {
      const res = NextResponse.json(
        {
          ok: false,
          message:
            "We could not deliver your submission right now. Please try again or email partners@converzmedia.com.",
        },
        { status: 502 }
      );
      return attachRateCookie(res, cookieInfo);
    }

    // Best-effort auto-reply for contact/advertiser/publisher forms (non-blocking failure)
    if (formType !== "prelander" && autoReplySummary && visitorEmail) {
      void withTimeout(
        resend.emails.send({
          from,
          to: [visitorEmail],
          replyTo: to,
          subject: stripHeaderInjection(`We received your message — ${site.brandName}`, 120),
          html: buildAutoReplyEmailHtml({
            recipientName: visitorName,
            summary: autoReplySummary,
            contactEmail: to,
            brandName: site.brandName,
            tagline: site.tagline,
          }),
        }),
        EMAIL_SEND_TIMEOUT_MS,
        "Auto-reply send"
      ).catch(() => {
        // Ignore auto-reply failures so primary submission remains successful.
      });
    }

    // Optional pre-lander webhook POST (non-blocking failure)
    const webhookUrl = process.env.PRELANDER_POST_URL?.trim();
    if (prelanderWebhookPayload && webhookUrl) {
      try {
        const parsedWebhook = new URL(webhookUrl);
        if (parsedWebhook.protocol === "https:") {
          const controller = new AbortController();
          const t = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);
          await fetch(parsedWebhook.toString(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(prelanderWebhookPayload),
            signal: controller.signal,
          }).finally(() => clearTimeout(t));
        }
      } catch {
        // Ignore webhook errors; email delivery already succeeded.
      }
    }

    const res = NextResponse.json({
      ok: true,
      message: "Your submission has been received. Our team will respond shortly.",
    });
    return attachRateCookie(res, cookieInfo);
  } catch {
    const res = NextResponse.json(
      {
        ok: false,
        message:
          "The submission timed out. Please try again or reach us directly at partners@converzmedia.com.",
      },
      { status: 504 }
    );
    return attachRateCookie(res, cookieInfo);
  }
}
