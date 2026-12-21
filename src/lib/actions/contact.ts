"use server";

import { contactSubmissionSchema } from "@/lib/schemas";
import {
  isHoneypotTriggered,
  isRateLimited,
  sendFormEmail,
  verifyTurnstileToken,
  type FormActionState,
} from "@/lib/actions/email-utils";

export type ContactActionState = FormActionState;

export async function submitContactAction(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  if (isHoneypotTriggered(formData.get("website"))) {
    return { status: "success", message: "Thank you for contacting ConverzMedia." };
  }

  if (await isRateLimited()) {
    return {
      status: "error",
      message: "Too many submissions received. Please wait a few minutes or email partners@converzmedia.com.",
    };
  }

  const parsed = contactSubmissionSchema.safeParse({
    inquiryType: formData.get("inquiryType"),
    name: formData.get("name"),
    company: formData.get("company"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    vertical: formData.get("vertical") ?? "",
    message: formData.get("message"),
    consent: formData.get("consent") === "on" || formData.get("consent") === "true",
    website: "",
    turnstileToken: String(formData.get("cf-turnstile-response") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!(await verifyTurnstileToken(parsed.data.turnstileToken))) {
    return {
      status: "error",
      message: "Security verification failed. Please complete the Turnstile check and try again.",
    };
  }

  const d = parsed.data;
  const result = await sendFormEmail({
    recipientType: d.inquiryType,
    subject: `[${d.inquiryType.toUpperCase()}] New inquiry from ${d.company}`,
    heading: `New ${d.inquiryType} Inquiry — ${d.company}`,
    replyTo: d.email,
    rows: [
      ["Inquiry Type", d.inquiryType],
      ["Name", d.name],
      ["Company", d.company],
      ["Work Email", d.email],
      ["Phone", d.phone || "Not provided"],
      ["Primary Vertical", d.vertical || "Not specified"],
      ["Message", d.message],
    ],
    autoReply: {
      to: d.email,
      name: d.name,
      subject: `We received your ConverzMedia inquiry — ${d.company}`,
      summary: `We received your ${d.inquiryType} inquiry for ${d.company}.`,
    },
  });

  if (!result.ok) {
    return { status: "error", message: result.errorMessage };
  }

  return {
    status: "success",
    message: "Thank you for contacting ConverzMedia. Our team will respond shortly.",
  };
}
