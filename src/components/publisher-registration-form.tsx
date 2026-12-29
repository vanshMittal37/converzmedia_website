"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { PublishersPageContent } from "@/lib/schemas";
import { cn, hexToRgba } from "@/lib/utils";

type FieldErrors = Record<string, string[] | undefined>;

export function PublisherRegistrationForm({
  content,
  verticals,
  turnstileSiteKey,
}: {
  content: PublishersPageContent["registerForm"];
  verticals: Array<{ slug: string; name: string; color: string }>;
  turnstileSiteKey?: string;
}) {
  const [name, setName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [contactHandle, setContactHandle] = React.useState("");
  const [websiteUrl, setWebsiteUrl] = React.useState("");
  const [selectedTraffic, setSelectedTraffic] = React.useState<string[]>([]);
  const [selectedVerticals, setSelectedVerticals] = React.useState<string[]>([]);
  const [monthlyVolume, setMonthlyVolume] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [agreeTerms, setAgreeTerms] = React.useState(false);
  const [honeypot, setHoneypot] = React.useState("");

  const [turnstileToken, setTurnstileToken] = React.useState("");
  const [turnstileResetKey, setTurnstileResetKey] = React.useState(0);

  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<FieldErrors>({});

  function toggleTraffic(item: string) {
    setSelectedTraffic((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  function toggleVertical(nameVal: string) {
    setSelectedVerticals((prev) =>
      prev.includes(nameVal) ? prev.filter((x) => x !== nameVal) : [...prev, nameVal]
    );
  }

  function resetTurnstile() {
    setTurnstileToken("");
    setTurnstileResetKey((prev) => prev + 1);
  }

  function clearForm() {
    setName("");
    setCompany("");
    setEmail("");
    setContactHandle("");
    setWebsiteUrl("");
    setSelectedTraffic([]);
    setSelectedVerticals([]);
    setMonthlyVolume("");
    setMessage("");
    setAgreeTerms(false);
    setHoneypot("");
    resetTurnstile();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const localErrors: FieldErrors = {};
    if (name.trim().length < 2) localErrors.name = ["Please enter your name."];
    if (company.trim().length < 2) {
      localErrors.company = ["Please enter your company or network name."];
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      localErrors.email = ["Please enter a valid email address."];
    }
    if (contactHandle.trim().length < 3) {
      localErrors.contactHandle = ["Please enter your phone, Skype, or Telegram."];
    }
    if (websiteUrl.trim().length < 4) {
      localErrors.websiteUrl = ["Please enter your website or traffic source URL."];
    }
    if (selectedTraffic.length === 0) {
      localErrors.trafficTypes = ["Please select at least one traffic type."];
    }
    if (selectedVerticals.length === 0) {
      localErrors.verticals = ["Please select at least one vertical."];
    }
    if (!monthlyVolume.trim()) {
      localErrors.monthlyVolume = ["Please choose an estimated monthly volume."];
    }
    if (message.trim().length < 10) {
      localErrors.message = ["Please share brief details about your traffic and geos."];
    }
    if (!agreeTerms) {
      localErrors.agreeTerms = ["Please agree to our Terms & Conditions and Privacy Policy."];
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setStatus("error");
      setErrorMessage("Please review the highlighted fields and try again.");
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setStatus("error");
      setErrorMessage("Please complete the security verification check before submitting.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "publisher",
          data: {
            name: name.trim(),
            company: company.trim(),
            email: email.trim(),
            contactHandle: contactHandle.trim(),
            websiteUrl: websiteUrl.trim(),
            trafficTypes: selectedTraffic,
            verticals: selectedVerticals,
            monthlyVolume: monthlyVolume.trim(),
            message: message.trim(),
            agreeTerms,
            honeypot,
            turnstileToken,
          },
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !result?.ok) {
        setStatus("error");
        setErrorMessage(
          result?.message || "We could not submit your application right now. Please try again."
        );
        if (result?.fieldErrors) setFieldErrors(result.fieldErrors);
        resetTurnstile();
        return;
      }

      clearForm();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error occurred while submitting your application. Please try again."
      );
      resetTurnstile();
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#FDE6D0] bg-[#F5ECE1] p-8 text-center sm:p-12"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F07A1A]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#17171A]">
          {content.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#3F3B36]">
          {content.successMessage}
        </p>
      </div>
    );
  }

  const isPending = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pub_company_fax">Company Fax</label>
        <input
          id="pub_company_fax"
          name="company_fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="pub_name">{content.fields.name.label}</Label>
          <Input
            id="pub_name"
            name="name"
            required
            disabled={isPending}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={content.fields.name.placeholder}
          />
          {fieldErrors.name?.[0] && (
            <p className="text-xs text-red-600">{fieldErrors.name[0]}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pub_company">{content.fields.company.label}</Label>
          <Input
            id="pub_company"
            name="company"
            required
            disabled={isPending}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={content.fields.company.placeholder}
          />
          {fieldErrors.company?.[0] && (
            <p className="text-xs text-red-600">{fieldErrors.company[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="pub_email">{content.fields.email.label}</Label>
          <Input
            id="pub_email"
            name="email"
            type="email"
            required
            disabled={isPending}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={content.fields.email.placeholder}
          />
          {fieldErrors.email?.[0] && (
            <p className="text-xs text-red-600">{fieldErrors.email[0]}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pub_contactHandle">{content.fields.contactHandle.label}</Label>
          <Input
            id="pub_contactHandle"
            name="contactHandle"
            required
            disabled={isPending}
            value={contactHandle}
            onChange={(e) => setContactHandle(e.target.value)}
            placeholder={content.fields.contactHandle.placeholder}
          />
          {fieldErrors.contactHandle?.[0] && (
            <p className="text-xs text-red-600">{fieldErrors.contactHandle[0]}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pub_websiteUrl">{content.fields.website.label}</Label>
        <Input
          id="pub_websiteUrl"
          name="websiteUrl"
          required
          disabled={isPending}
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
          placeholder={content.fields.website.placeholder}
        />
        {fieldErrors.websiteUrl?.[0] && (
          <p className="text-xs text-red-600">{fieldErrors.websiteUrl[0]}</p>
        )}
      </div>

      {/* Traffic Types Multi-Select Chips */}
      <div className="space-y-2.5">
        <div>
          <Label>{content.fields.trafficTypes.label}</Label>
          <p className="mt-1 text-xs text-[#756E66]">{content.fields.trafficTypes.helper}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {content.trafficOptions.map((option) => {
            const active = selectedTraffic.includes(option);
            return (
              <button
                key={option}
                type="button"
                disabled={isPending}
                onClick={() => toggleTraffic(option)}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold transition-all disabled:opacity-60",
                  active
                    ? "border-[#F07A1A] bg-[#F5ECE1] text-[#232326] shadow-sm"
                    : "border-[#D8CCC0] bg-white text-[#3F3B36] hover:border-[#F07A1A]"
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
        {fieldErrors.trafficTypes?.[0] && (
          <p className="text-xs text-red-600">{fieldErrors.trafficTypes[0]}</p>
        )}
      </div>

      {/* Verticals Multi-Select Chips */}
      <div className="space-y-2.5">
        <div>
          <Label>{content.fields.verticals.label}</Label>
          <p className="mt-1 text-xs text-[#756E66]">{content.fields.verticals.helper}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {verticals.map((v) => {
            const active = selectedVerticals.includes(v.name);
            return (
              <button
                key={v.slug}
                type="button"
                disabled={isPending}
                onClick={() => toggleVertical(v.name)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all disabled:opacity-60",
                  active
                    ? "shadow-sm"
                    : "border-[#D8CCC0] bg-white text-[#3F3B36] hover:border-[#F07A1A]"
                )}
                style={
                  active
                    ? {
                        backgroundColor: hexToRgba(v.color, 0.14),
                        borderColor: v.color,
                        color: "#17171A",
                      }
                    : undefined
                }
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: v.color }}
                  aria-hidden="true"
                />
                {v.name}
              </button>
            );
          })}
        </div>
        {fieldErrors.verticals?.[0] && (
          <p className="text-xs text-red-600">{fieldErrors.verticals[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="pub_monthlyVolume">{content.fields.monthlyVolume.label}</Label>
        <select
          id="pub_monthlyVolume"
          name="monthlyVolume"
          required
          disabled={isPending}
          value={monthlyVolume}
          onChange={(e) => setMonthlyVolume(e.target.value)}
          className="flex h-11 w-full rounded-xl border border-[#D8CCC0] bg-white px-4 py-2 text-sm text-[#17171A] focus-visible:border-[#F07A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07A1A]/20 disabled:opacity-60"
        >
          <option value="">{content.fields.monthlyVolume.placeholder}</option>
          {content.fields.monthlyVolume.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {fieldErrors.monthlyVolume?.[0] && (
          <p className="text-xs text-red-600">{fieldErrors.monthlyVolume[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="pub_message">{content.fields.message.label}</Label>
        <Textarea
          id="pub_message"
          name="message"
          required
          disabled={isPending}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={content.fields.message.placeholder}
        />
        {fieldErrors.message?.[0] && (
          <p className="text-xs text-red-600">{fieldErrors.message[0]}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#5B5650]">
          <input
            type="checkbox"
            name="agreeTerms"
            required
            disabled={isPending}
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#D8CCC0] text-[#F07A1A] focus:ring-[#F07A1A]"
          />
          <span>{content.fields.agreeTerms.label}</span>
        </label>
        {fieldErrors.agreeTerms?.[0] && (
          <p className="text-xs text-red-600">{fieldErrors.agreeTerms[0]}</p>
        )}
      </div>

      {turnstileSiteKey && (
        <TurnstileWidget
          siteKey={turnstileSiteKey}
          theme="light"
          resetKey={turnstileResetKey}
          onVerify={(token) => setTurnstileToken(token)}
          onExpire={() => setTurnstileToken("")}
          onError={() => setTurnstileToken("")}
          className="pt-1"
        />
      )}

      <Button type="submit" variant="primary" size="lg" disabled={isPending} className="w-full sm:w-auto">
        {isPending ? content.submittingButton : content.submitButton}
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
      </Button>
    </form>
  );
}
