"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ContactPageContent } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type FieldErrors = Record<string, string[] | undefined>;

export function ContactForm({
  content,
  defaultType = "advertiser",
  turnstileSiteKey,
}: {
  content: ContactPageContent["form"];
  defaultType?: "advertiser" | "publisher" | "compliance" | "general";
  turnstileSiteKey?: string;
}) {
  const [selectedType, setSelectedType] = React.useState(defaultType);
  const [name, setName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [honeypot, setHoneypot] = React.useState("");

  const [turnstileToken, setTurnstileToken] = React.useState("");
  const [turnstileResetKey, setTurnstileResetKey] = React.useState(0);

  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<FieldErrors>({});

  React.useEffect(() => {
    setSelectedType(defaultType);
  }, [defaultType]);

  function resetTurnstile() {
    setTurnstileToken("");
    setTurnstileResetKey((prev) => prev + 1);
  }

  function clearForm() {
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setMessage("");
    setConsent(false);
    setHoneypot("");
    resetTurnstile();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    // Client-side validation (preserves entered values on failure)
    const localErrors: FieldErrors = {};
    if (name.trim().length < 2) localErrors.name = ["Please enter your full name."];
    if (company.trim().length < 2) localErrors.company = ["Please enter your company name."];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      localErrors.email = ["Please enter a valid work email address."];
    }
    if (message.trim().length < 15) {
      localErrors.message = ["Please share at least a brief sentence about your campaign or traffic."];
    }
    if (!consent) {
      localErrors.consent = ["Please confirm you agree to be contacted regarding this inquiry."];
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
          formType: "contact",
          data: {
            inquiryType: selectedType,
            name: name.trim(),
            company: company.trim(),
            email: email.trim(),
            phone: phone.trim(),
            message: message.trim(),
            consent,
            website: honeypot,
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
        setErrorMessage(result?.message || content.errorFallback);
        if (result?.fieldErrors) setFieldErrors(result.fieldErrors);
        resetTurnstile();
        return;
      }

      clearForm();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error occurred while sending your message. Please try again."
      );
      resetTurnstile();
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#FDE6D0] bg-[#F5ECE1] p-8 text-center sm:p-10"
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
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#17171A]">{content.heading}</h2>
        <p className="mt-1.5 text-sm text-[#756E66]">{content.subheading}</p>
      </div>

      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* "I am a..." Interactive Toggle */}
      <div className="space-y-2.5">
        <Label>{content.toggleLabel}</Label>
        <div
          role="radiogroup"
          aria-label={content.toggleLabel}
          className="grid grid-cols-3 gap-2 rounded-2xl border border-[#D8CCC0] bg-white p-1.5"
        >
          {content.inquiryTypes.map((option) => {
            const active = selectedType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={isPending}
                onClick={() => setSelectedType(option.value)}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-semibold transition-all disabled:opacity-60",
                  active
                    ? option.value === "advertiser"
                      ? "bg-[#F07A1A] text-[#17171A] shadow-sm"
                      : "bg-[#F07A1A] text-white shadow-sm"
                    : "text-[#5B5650] hover:bg-[#FBF6F0] hover:text-[#17171A]"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{content.fields.name.label}</Label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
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
          <Label htmlFor="company">{content.fields.company.label}</Label>
          <Input
            id="company"
            name="company"
            type="text"
            required
            autoComplete="organization"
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
          <Label htmlFor="email">{content.fields.email.label}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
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
          <Label htmlFor="phone">{content.fields.phone.label}</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            disabled={isPending}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={content.fields.phone.placeholder}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{content.fields.message.label}</Label>
        <Textarea
          id="message"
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
            name="consent"
            required
            disabled={isPending}
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#D8CCC0] text-[#F07A1A] focus:ring-[#F07A1A]"
          />
          <span>{content.fields.consent.label}</span>
        </label>
        {fieldErrors.consent?.[0] && (
          <p className="text-xs text-red-600">{fieldErrors.consent[0]}</p>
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

      <Button
        type="submit"
        variant={selectedType === "advertiser" ? "amber" : "primary"}
        size="lg"
        disabled={isPending}
        className="w-full sm:w-auto"
      >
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
