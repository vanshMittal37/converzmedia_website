"use client";

import * as React from "react";
import Script from "next/script";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactAction, type ContactActionState } from "@/lib/actions/contact";
import type { ContactPageContent } from "@/lib/schemas";
import { cn } from "@/lib/utils";

const INITIAL_STATE: ContactActionState = { status: "idle" };

export function ContactForm({
  content,
  defaultType = "advertiser",
  turnstileSiteKey,
}: {
  content: ContactPageContent["form"];
  defaultType?: "advertiser" | "publisher" | "compliance" | "general";
  turnstileSiteKey?: string;
}) {
  const [state, formAction, isPending] = React.useActionState(submitContactAction, INITIAL_STATE);
  const [selectedType, setSelectedType] = React.useState(defaultType);

  React.useEffect(() => {
    setSelectedType(defaultType);
  }, [defaultType]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#DCE9FF] bg-[#EEF4FF] p-8 text-center sm:p-10"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0B63F6]/15 text-[#0B63F6]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#0A1F44]">
          {content.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#334155]">
          {content.successMessage}
        </p>
      </div>
    );
  }

  return (
    <>
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      )}

      <form action={formAction} noValidate className="space-y-6">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#0A1F44]">{content.heading}</h2>
          <p className="mt-1.5 text-sm text-[#64748B]">{content.subheading}</p>
        </div>

        {state.status === "error" && state.message && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{state.message}</span>
          </div>
        )}

        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {/* "I am a..." Interactive Toggle */}
        <div className="space-y-2.5">
          <Label>{content.toggleLabel}</Label>
          <input type="hidden" name="inquiryType" value={selectedType} />
          <div
            role="radiogroup"
            aria-label={content.toggleLabel}
            className="grid grid-cols-3 gap-2 rounded-2xl border border-[#CBD5E1] bg-white p-1.5"
          >
            {content.inquiryTypes.map((option) => {
              const active = selectedType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedType(option.value)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm font-semibold transition-all",
                    active
                      ? option.value === "advertiser"
                        ? "bg-[#0B63F6] text-[#0A1F44] shadow-sm"
                        : "bg-[#0B63F6] text-white shadow-sm"
                      : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0A1F44]"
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
              placeholder={content.fields.name.placeholder}
            />
            {state.fieldErrors?.name?.[0] && (
              <p className="text-xs text-red-600">{state.fieldErrors.name[0]}</p>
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
              placeholder={content.fields.company.placeholder}
            />
            {state.fieldErrors?.company?.[0] && (
              <p className="text-xs text-red-600">{state.fieldErrors.company[0]}</p>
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
              placeholder={content.fields.email.placeholder}
            />
            {state.fieldErrors?.email?.[0] && (
              <p className="text-xs text-red-600">{state.fieldErrors.email[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">{content.fields.phone.label}</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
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
            placeholder={content.fields.message.placeholder}
          />
          {state.fieldErrors?.message?.[0] && (
            <p className="text-xs text-red-600">{state.fieldErrors.message[0]}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#475569]">
            <input
              type="checkbox"
              name="consent"
              required
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#0B63F6] focus:ring-[#0B63F6]"
            />
            <span>{content.fields.consent.label}</span>
          </label>
          {state.fieldErrors?.consent?.[0] && (
            <p className="text-xs text-red-600">{state.fieldErrors.consent[0]}</p>
          )}
        </div>

        {turnstileSiteKey && (
          <div className="pt-1">
            <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="light" />
          </div>
        )}

        <Button
          type="submit"
          variant={selectedType === "advertiser" ? "amber" : "primary"}
          size="lg"
          disabled={isPending}
          className="w-full sm:w-auto"
        >
          {isPending ? content.submittingButton : content.submitButton}
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
    </>
  );
}
