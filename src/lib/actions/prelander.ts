"use server";

import { Resend } from "resend";
import { z } from "zod";
import { getSiteContent } from "@/lib/content";
import { buildInquiryEmailHtml } from "@/lib/email-template";
import { isHoneypotTriggered, isRateLimited, type FormActionState } from "@/lib/actions/email-utils";

const prelanderLeadSchema = z.object({
  slug: z.string().min(1),
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(40),
  zip: z.string().trim().regex(/^\d{5}$/, "Please enter a valid 5-digit US ZIP code."),
  consent: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the consent notice to continue." }),
  }),
});

export async function submitPrelanderLeadAction(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  if (isHoneypotTriggered(formData.get("fax_number"))) {
    return { status: "success", message: "Thank you." };
  }

  if (await isRateLimited()) {
    return {
      status: "error",
      message: "Too many submissions received. Please try again shortly.",
    };
  }

  const slug = String(formData.get("slug") ?? "").trim();
  const parsed = prelanderLeadSchema.safeParse({
    slug,
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    zip: formData.get("zip"),
    consent: formData.get("consent") === "on" || formData.get("consent") === "true",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please review your details and confirm consent.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  // Collect all submitted fields including answers + UTM/click IDs
  const payload: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (key === "fax_number" || key.startsWith("$ACTION")) continue;
    payload[key] = String(value);
  }
  payload.submitted_at = new Date().toISOString();

  const rows: Array<[string, string]> = Object.entries(payload).map(([k, v]) => [k, v || "—"]);

  const site = getSiteContent();
  const recipient =
    process.env.PRELANDER_TO_EMAIL?.trim() ||
    process.env.CONTACT_TO_EMAIL?.trim() ||
    site.contact.email;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || `${site.brandName} <no-reply@converzmedia.com>`;
  const webhookUrl = process.env.PRELANDER_POST_URL?.trim();

  // Optional webhook POST
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Do not fail lead capture if optional webhook times out; email delivery remains primary.
    }
  }

  if (!resendApiKey) {
    if (process.env.NODE_ENV !== "production") {
      return { status: "success", message: "Lead captured (dev mode — RESEND_API_KEY not set)." };
    }
    return {
      status: "error",
      message: "Lead delivery is temporarily unavailable. Please try again later.",
    };
  }

  try {
    const resend = new Resend(resendApiKey);
    const html = buildInquiryEmailHtml({
      heading: `New Pre-Lander Lead — ${slug}`,
      tagline: `${site.brandName} — ${site.tagline}`,
      rows,
    });

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [recipient],
      replyTo: parsed.data.email,
      subject: `New Pre-Lander Lead - ${slug} (${parsed.data.zip})`,
      html,
    });

    if (error) {
      return { status: "error", message: "Could not submit your request. Please try again." };
    }

    return { status: "success", message: "Your request has been submitted." };
  } catch {
    return { status: "error", message: "Unexpected error submitting request. Please try again." };
  }
}
