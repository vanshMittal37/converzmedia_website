"use server";

import { advertiserInquirySchema, publisherApplicationSchema } from "@/lib/schemas";
import {
  isHoneypotTriggered,
  isRateLimited,
  sendFormEmail,
  verifyTurnstileToken,
  type FormActionState,
} from "@/lib/actions/email-utils";

export type PartnershipActionState = FormActionState;

export async function submitAdvertiserInquiryAction(
  _prevState: PartnershipActionState,
  formData: FormData
): Promise<PartnershipActionState> {
  if (isHoneypotTriggered(formData.get("company_fax"))) {
    return { status: "success", message: "Thank you for your inquiry." };
  }

  if (await isRateLimited()) {
    return {
      status: "error",
      message: "Too many submissions received. Please wait a few minutes or email partners@converzmedia.com.",
    };
  }

  const parsed = advertiserInquirySchema.safeParse({
    fullName: formData.get("fullName"),
    company: formData.get("company"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    websiteUrl: formData.get("websiteUrl"),
    verticals: formData.getAll("verticals").map(String),
    monthlyVolume: formData.get("monthlyVolume"),
    targetCpl: formData.get("targetCpl") ?? "",
    targetStates: formData.get("targetStates") ?? "",
    message: formData.get("message"),
    consent: formData.get("consent") === "on" || formData.get("consent") === "true",
    honeypot: "",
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
      message: "Security verification failed. Please complete the Turnstile check.",
    };
  }

  const d = parsed.data;
  const result = await sendFormEmail({
    recipientType: "advertiser",
    subject: `New Advertiser Inquiry - ${d.company}`,
    heading: `New Advertiser Inquiry — ${d.company}`,
    replyTo: d.email,
    rows: [
      ["Full Name", d.fullName],
      ["Company", d.company],
      ["Work Email", d.email],
      ["Phone", d.phone],
      ["Website", d.websiteUrl],
      ["Verticals", d.verticals.join(", ")],
      ["Monthly Volume Needed", d.monthlyVolume],
      ["Target CPL Budget", d.targetCpl || "Not specified"],
      ["Target States", d.targetStates || "Not specified"],
      ["Message", d.message],
    ],
    autoReply: {
      to: d.email,
      name: d.fullName,
      subject: `We received your ConverzMedia inquiry — ${d.company}`,
      summary: `We received your advertiser inquiry for ${d.company} covering ${d.verticals.join(", ")}.`,
    },
  });

  if (!result.ok) {
    return { status: "error", message: result.errorMessage };
  }

  return {
    status: "success",
    message: "Your advertiser inquiry has been received.",
  };
}

export async function submitPublisherApplicationAction(
  _prevState: PartnershipActionState,
  formData: FormData
): Promise<PartnershipActionState> {
  if (isHoneypotTriggered(formData.get("company_fax"))) {
    return { status: "success", message: "Thank you for applying." };
  }

  if (await isRateLimited()) {
    return {
      status: "error",
      message: "Too many submissions received. Please wait a few minutes or email partners@converzmedia.com.",
    };
  }

  const parsed = publisherApplicationSchema.safeParse({
    name: formData.get("name"),
    company: formData.get("company"),
    email: formData.get("email"),
    contactHandle: formData.get("contactHandle"),
    websiteUrl: formData.get("websiteUrl"),
    trafficTypes: formData.getAll("trafficTypes").map(String),
    verticals: formData.getAll("verticals").map(String),
    monthlyVolume: formData.get("monthlyVolume"),
    message: formData.get("message"),
    agreeTerms: formData.get("agreeTerms") === "on" || formData.get("agreeTerms") === "true",
    honeypot: "",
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
      message: "Security verification failed. Please complete the Turnstile check.",
    };
  }

  const d = parsed.data;
  const result = await sendFormEmail({
    recipientType: "publisher",
    subject: `New Publisher Application - ${d.company}`,
    heading: `New Publisher Application — ${d.company}`,
    replyTo: d.email,
    rows: [
      ["Name", d.name],
      ["Company", d.company],
      ["Email", d.email],
      ["Phone / Skype / Telegram", d.contactHandle],
      ["Website / Traffic URL", d.websiteUrl],
      ["Traffic Types", d.trafficTypes.join(", ")],
      ["Verticals of Interest", d.verticals.join(", ")],
      ["Monthly Volume Range", d.monthlyVolume],
      ["Message", d.message],
    ],
    autoReply: {
      to: d.email,
      name: d.name,
      subject: `We received your ConverzMedia publisher application — ${d.company}`,
      summary: `We received your publisher application for ${d.company} covering ${d.trafficTypes.join(", ")}.`,
    },
  });

  if (!result.ok) {
    return { status: "error", message: result.errorMessage };
  }

  return {
    status: "success",
    message: "Your publisher application has been received.",
  };
}
