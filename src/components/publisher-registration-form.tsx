"use client";

import * as React from "react";
import Script from "next/script";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  submitPublisherApplicationAction,
  type PartnershipActionState,
} from "@/lib/actions/partnerships";
import type { PublishersPageContent } from "@/lib/schemas";
import { cn, hexToRgba } from "@/lib/utils";

const INITIAL_STATE: PartnershipActionState = { status: "idle" };

export function PublisherRegistrationForm({
  content,
  verticals,
  turnstileSiteKey,
}: {
  content: PublishersPageContent["registerForm"];
  verticals: Array<{ slug: string; name: string; color: string }>;
  turnstileSiteKey?: string;
}) {
  const [state, formAction, isPending] = React.useActionState(
    submitPublisherApplicationAction,
    INITIAL_STATE
  );
  const [selectedTraffic, setSelectedTraffic] = React.useState<string[]>([]);
  const [selectedVerticals, setSelectedVerticals] = React.useState<string[]>([]);

  function toggleTraffic(item: string) {
    setSelectedTraffic((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  function toggleVertical(name: string) {
    setSelectedVerticals((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  }

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#DCE9FF] bg-[#EEF4FF] p-8 text-center sm:p-12"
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
        {state.status === "error" && state.message && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{state.message}</span>
          </div>
        )}

        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="pub_company_fax">Company Fax</label>
          <input id="pub_company_fax" name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pub_name">{content.fields.name.label}</Label>
            <Input id="pub_name" name="name" required placeholder={content.fields.name.placeholder} />
            {state.fieldErrors?.name?.[0] && (
              <p className="text-xs text-red-600">{state.fieldErrors.name[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="pub_company">{content.fields.company.label}</Label>
            <Input
              id="pub_company"
              name="company"
              required
              placeholder={content.fields.company.placeholder}
            />
            {state.fieldErrors?.company?.[0] && (
              <p className="text-xs text-red-600">{state.fieldErrors.company[0]}</p>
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
              placeholder={content.fields.email.placeholder}
            />
            {state.fieldErrors?.email?.[0] && (
              <p className="text-xs text-red-600">{state.fieldErrors.email[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="pub_contactHandle">{content.fields.contactHandle.label}</Label>
            <Input
              id="pub_contactHandle"
              name="contactHandle"
              required
              placeholder={content.fields.contactHandle.placeholder}
            />
            {state.fieldErrors?.contactHandle?.[0] && (
              <p className="text-xs text-red-600">{state.fieldErrors.contactHandle[0]}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="pub_websiteUrl">{content.fields.website.label}</Label>
          <Input
            id="pub_websiteUrl"
            name="websiteUrl"
            required
            placeholder={content.fields.website.placeholder}
          />
          {state.fieldErrors?.websiteUrl?.[0] && (
            <p className="text-xs text-red-600">{state.fieldErrors.websiteUrl[0]}</p>
          )}
        </div>

        {/* Traffic Types Multi-Select Chips */}
        <div className="space-y-2.5">
          <div>
            <Label>{content.fields.trafficTypes.label}</Label>
            <p className="mt-1 text-xs text-[#64748B]">{content.fields.trafficTypes.helper}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {content.trafficOptions.map((option) => {
              const active = selectedTraffic.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleTraffic(option)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                    active
                      ? "border-[#0B63F6] bg-[#EEF4FF] text-[#1E3A6E] shadow-sm"
                      : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0B63F6]"
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {selectedTraffic.map((val) => (
            <input key={val} type="hidden" name="trafficTypes" value={val} />
          ))}
          {state.fieldErrors?.trafficTypes?.[0] && (
            <p className="text-xs text-red-600">{state.fieldErrors.trafficTypes[0]}</p>
          )}
        </div>

        {/* Verticals Multi-Select Chips */}
        <div className="space-y-2.5">
          <div>
            <Label>{content.fields.verticals.label}</Label>
            <p className="mt-1 text-xs text-[#64748B]">{content.fields.verticals.helper}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {verticals.map((v) => {
              const active = selectedVerticals.includes(v.name);
              return (
                <button
                  key={v.slug}
                  type="button"
                  onClick={() => toggleVertical(v.name)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all",
                    active
                      ? "shadow-sm"
                      : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0B63F6]"
                  )}
                  style={
                    active
                      ? {
                          backgroundColor: hexToRgba(v.color, 0.14),
                          borderColor: v.color,
                          color: "#0A1F44",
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
          {selectedVerticals.map((val) => (
            <input key={val} type="hidden" name="verticals" value={val} />
          ))}
          {state.fieldErrors?.verticals?.[0] && (
            <p className="text-xs text-red-600">{state.fieldErrors.verticals[0]}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pub_monthlyVolume">{content.fields.monthlyVolume.label}</Label>
          <select
            id="pub_monthlyVolume"
            name="monthlyVolume"
            required
            defaultValue=""
            className="flex h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm text-[#0A1F44] focus-visible:border-[#0B63F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6]/20"
          >
            <option value="">{content.fields.monthlyVolume.placeholder}</option>
            {content.fields.monthlyVolume.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {state.fieldErrors?.monthlyVolume?.[0] && (
            <p className="text-xs text-red-600">{state.fieldErrors.monthlyVolume[0]}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pub_message">{content.fields.message.label}</Label>
          <Textarea
            id="pub_message"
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
              name="agreeTerms"
              required
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#0B63F6] focus:ring-[#0B63F6]"
            />
            <span>{content.fields.agreeTerms.label}</span>
          </label>
          {state.fieldErrors?.agreeTerms?.[0] && (
            <p className="text-xs text-red-600">{state.fieldErrors.agreeTerms[0]}</p>
          )}
        </div>

        {turnstileSiteKey && (
          <div className="pt-1">
            <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="light" />
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? content.submittingButton : content.submitButton}
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
    </>
  );
}
