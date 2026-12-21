"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { submitPrelanderLeadAction } from "@/lib/actions/prelander";
import type { FormActionState } from "@/lib/actions/email-utils";
import type { PrelanderContent } from "@/lib/schemas";
import { getIcon } from "@/lib/icons";
import { hexToRgba } from "@/lib/utils";

const INITIAL_STATE: FormActionState = { status: "idle" };
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "sub_id",
  "sub1",
  "sub2",
] as const;

function fireLeadEvent(slug: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
  };
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: "Lead", prelander: slug });
  }
  if (typeof w.fbq === "function") {
    w.fbq("track", "Lead", { content_name: slug });
  }
}

export function PrelanderFunnel({ prelander }: { prelander: PrelanderContent }) {
  const storageKey = `cm_prelander_${prelander.slug}`;
  const [state, formAction, isPending] = React.useActionState(
    submitPrelanderLeadAction,
    INITIAL_STATE
  );

  const [started, setStarted] = React.useState(false);
  const [stepIndex, setStepIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    if (prelander.hero.mode === "slider" && prelander.hero.slider) {
      initial.loan_amount = String(prelander.hero.slider.defaultValue);
    }
    return initial;
  });
  const [inputError, setInputError] = React.useState<string | null>(null);
  const [consentChecked, setConsentChecked] = React.useState(false);
  const [utmParams, setUtmParams] = React.useState<Record<string, string>>({});

  // Hydrate saved progress & capture UTM / click IDs
  React.useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          started?: boolean;
          stepIndex?: number;
          answers?: Record<string, string>;
        };
        if (parsed.answers) setAnswers((prev) => ({ ...prev, ...parsed.answers }));
        if (typeof parsed.stepIndex === "number") setStepIndex(parsed.stepIndex);
        if (parsed.started) setStarted(true);
      }
    } catch {
      // Ignore storage failures.
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const captured: Record<string, string> = {};
      for (const key of UTM_KEYS) {
        const val = params.get(key);
        if (val) captured[key] = val;
      }
      setUtmParams(captured);
    } catch {
      // Ignore URL parse errors.
    }
  }, [storageKey]);

  // Persist progress in sessionStorage
  React.useEffect(() => {
    if (state.status === "success") {
      try {
        window.sessionStorage.removeItem(storageKey);
      } catch {
        // Ignore.
      }
      fireLeadEvent(prelander.slug);
      return;
    }
    try {
      window.sessionStorage.setItem(
        storageKey,
        JSON.stringify({ started, stepIndex, answers })
      );
    } catch {
      // Ignore.
    }
  }, [started, stepIndex, answers, storageKey, state.status, prelander.slug]);

  const totalSteps = prelander.steps.length;
  const currentStep = prelander.steps[stepIndex];
  const progress = Math.round(((stepIndex + 1) / totalSteps) * 100);

  function setAnswer(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setInputError(null);
  }

  function startFromHeroZip(e: React.FormEvent) {
    e.preventDefault();
    const zip = (answers.zip ?? "").trim();
    if (!/^\d{5}$/.test(zip)) {
      setInputError("Please enter a valid 5-digit US ZIP code.");
      return;
    }
    setInputError(null);
    setStarted(true);
    setStepIndex(1); // Skip ZIP step since already captured in hero
  }

  function startFromHeroSlider() {
    setInputError(null);
    setStarted(true);
    setStepIndex(1); // Skip amount step since already captured in hero
  }

  function handleNext(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!currentStep) return;
    const val = (answers[currentStep.id] ?? "").trim();

    if (currentStep.inputType === "zip" && !/^\d{5}$/.test(val)) {
      setInputError("Please enter a valid 5-digit US ZIP code.");
      return;
    }
    if (currentStep.inputType === "text" && val.length < 2) {
      setInputError("Please enter your full name.");
      return;
    }
    if (currentStep.inputType === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setInputError("Please enter a valid email address.");
      return;
    }
    if (currentStep.inputType === "phone" && val.replace(/\D/g, "").length < 7) {
      setInputError("Please enter a valid phone number.");
      return;
    }

    setInputError(null);
    setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }

  if (state.status === "success") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
          style={{ backgroundColor: hexToRgba(prelander.color, 0.14), color: prelander.color }}
        >
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-heading text-3xl font-extrabold text-[#0B1B3F]">
          {prelander.thankYou.title}
        </h1>
        <p className="mt-3 text-base leading-7 text-[#475569]">{prelander.thankYou.description}</p>
        <p className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#64748B]">
          {prelander.thankYou.note}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero OR Active Multi-Step Funnel */}
      <section
        className="border-b border-[#E2E8F0] py-10 sm:py-16"
        style={{
          background: `radial-gradient(circle at 80% 10%, ${hexToRgba(prelander.color, 0.12)} 0%, #FFFFFF 55%)`,
        }}
      >
        <div className="mx-auto max-w-2xl px-4">
          {!started ? (
            <div className="text-center">
              <span
                className="inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: hexToRgba(prelander.color, 0.12),
                  color: prelander.color,
                }}
              >
                {prelander.hero.eyebrow}
              </span>
              <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#0B1B3F] sm:text-5xl">
                {prelander.hero.title}
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-[#475569]">
                {prelander.hero.subtitle}
              </p>

              {prelander.hero.mode === "zip" ? (
                <form
                  onSubmit={startFromHeroZip}
                  className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                >
                  <label htmlFor="hero_zip" className="sr-only">
                    US ZIP Code
                  </label>
                  <input
                    id="hero_zip"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    value={answers.zip ?? ""}
                    onChange={(e) => setAnswer("zip", e.target.value.replace(/\D/g, ""))}
                    placeholder={prelander.hero.zipPlaceholder ?? "Enter 5-digit ZIP"}
                    className="h-14 flex-1 rounded-xl border-2 border-[#CBD5E1] bg-white px-4 text-center text-lg font-semibold text-[#0B1B3F] focus:outline-none sm:text-left"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 text-base font-bold text-white shadow-md transition-opacity hover:opacity-95"
                    style={{ backgroundColor: prelander.color }}
                  >
                    {prelander.hero.ctaLabel}
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                prelander.hero.slider && (
                  <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                    <label
                      htmlFor="hero_loan_slider"
                      className="text-xs font-bold uppercase tracking-wider text-[#64748B]"
                    >
                      {prelander.hero.slider.label}
                    </label>
                    <p
                      className="mt-2 font-heading text-4xl font-extrabold"
                      style={{ color: prelander.color }}
                    >
                      ${Number(answers.loan_amount ?? prelander.hero.slider.defaultValue).toLocaleString()}
                    </p>
                    <input
                      id="hero_loan_slider"
                      type="range"
                      min={prelander.hero.slider.min}
                      max={prelander.hero.slider.max}
                      step={prelander.hero.slider.step}
                      value={Number(answers.loan_amount ?? prelander.hero.slider.defaultValue)}
                      onChange={(e) => setAnswer("loan_amount", e.target.value)}
                      className="mt-5 h-2 w-full cursor-pointer accent-[#14B8A6]"
                    />
                    <div className="mt-2 flex justify-between text-xs text-[#64748B]">
                      <span>${prelander.hero.slider.min.toLocaleString()}</span>
                      <span>${prelander.hero.slider.max.toLocaleString()}</span>
                    </div>
                    <button
                      type="button"
                      onClick={startFromHeroSlider}
                      className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl px-7 text-base font-bold text-white shadow-md transition-opacity hover:opacity-95"
                      style={{ backgroundColor: prelander.color }}
                    >
                      {prelander.hero.ctaLabel}
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                )
              )}

              {inputError && (
                <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                  {inputError}
                </p>
              )}
            </div>
          ) : (
            /* Guided One-Question-Per-Screen Card */
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_32px_-16px_rgba(11,27,63,0.14)] sm:p-8">
              <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#64748B]">
                <span>
                  Step {stepIndex + 1} of {totalSteps}
                </span>
                <span style={{ color: prelander.color }}>{progress}%</span>
              </div>
              <div className="mb-7 h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: `${progress}%`, backgroundColor: prelander.color }}
                />
              </div>

              {currentStep && currentStep.inputType !== "consent" ? (
                <form onSubmit={handleNext}>
                  <h2 className="font-heading text-2xl font-extrabold text-[#0B1B3F] sm:text-3xl">
                    {currentStep.question}
                  </h2>
                  {currentStep.helperText && (
                    <p className="mt-2 text-sm text-[#64748B]">{currentStep.helperText}</p>
                  )}

                  {currentStep.inputType === "choice" && currentStep.options && (
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {currentStep.options.map((opt) => {
                        const selected = answers[currentStep.id] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setAnswer(currentStep.id, opt);
                              setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
                            }}
                            className="flex min-h-[56px] items-center justify-between rounded-2xl border-2 px-5 py-3.5 text-left text-sm font-bold text-[#0B1B3F] transition-colors hover:bg-[#F8FAFC]"
                            style={{
                              borderColor: selected ? prelander.color : "#E2E8F0",
                              backgroundColor: selected ? hexToRgba(prelander.color, 0.08) : "#FFFFFF",
                            }}
                          >
                            <span>{opt}</span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {currentStep.inputType === "slider" && currentStep.slider && (
                    <div className="mt-6">
                      <p
                        className="text-center font-heading text-4xl font-extrabold"
                        style={{ color: prelander.color }}
                      >
                        {currentStep.slider.prefix ?? ""}
                        {Number(answers[currentStep.id] ?? currentStep.slider.defaultValue).toLocaleString()}
                      </p>
                      <input
                        type="range"
                        aria-label={currentStep.question}
                        min={currentStep.slider.min}
                        max={currentStep.slider.max}
                        step={currentStep.slider.step}
                        value={Number(answers[currentStep.id] ?? currentStep.slider.defaultValue)}
                        onChange={(e) => setAnswer(currentStep.id, e.target.value)}
                        className="mt-5 h-2 w-full cursor-pointer"
                      />
                      <button
                        type="submit"
                        className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-base font-bold text-white"
                        style={{ backgroundColor: prelander.color }}
                      >
                        Continue
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {(currentStep.inputType === "zip" ||
                    currentStep.inputType === "text" ||
                    currentStep.inputType === "email" ||
                    currentStep.inputType === "phone") && (
                    <div className="mt-6 space-y-4">
                      <label htmlFor={`step_${currentStep.id}`} className="sr-only">
                        {currentStep.question}
                      </label>
                      <input
                        id={`step_${currentStep.id}`}
                        type={
                          currentStep.inputType === "email"
                            ? "email"
                            : currentStep.inputType === "phone"
                              ? "tel"
                              : "text"
                        }
                        inputMode={
                          currentStep.inputType === "zip"
                            ? "numeric"
                            : currentStep.inputType === "phone"
                              ? "tel"
                              : undefined
                        }
                        maxLength={currentStep.inputType === "zip" ? 5 : 150}
                        value={answers[currentStep.id] ?? ""}
                        onChange={(e) => {
                          const v =
                            currentStep.inputType === "zip"
                              ? e.target.value.replace(/\D/g, "")
                              : e.target.value;
                          setAnswer(currentStep.id, v);
                        }}
                        placeholder={currentStep.placeholder}
                        className="h-14 w-full rounded-xl border-2 border-[#CBD5E1] px-4 text-lg font-medium text-[#0B1B3F] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-base font-bold text-white transition-opacity hover:opacity-95"
                        style={{ backgroundColor: prelander.color }}
                      >
                        Continue
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {inputError && (
                    <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                      {inputError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setInputError(null);
                      if (stepIndex === 0) setStarted(false);
                      else setStepIndex((prev) => Math.max(0, prev - 1));
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#0B1B3F]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                </form>
              ) : (
                /* Final Consent & Submit Step */
                <form action={formAction} className="space-y-5">
                  <input type="hidden" name="slug" value={prelander.slug} />
                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="go_fax">Fax</label>
                    <input id="go_fax" name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  {/* Hidden answers */}
                  {Object.entries(answers).map(([k, v]) => (
                    <input key={k} type="hidden" name={k} value={v} />
                  ))}
                  {/* Hidden UTM & click IDs */}
                  {Object.entries(utmParams).map(([k, v]) => (
                    <input key={k} type="hidden" name={k} value={v} />
                  ))}

                  <h2 className="font-heading text-2xl font-extrabold text-[#0B1B3F]">
                    {currentStep?.question}
                  </h2>
                  {currentStep?.helperText && (
                    <p className="text-sm text-[#64748B]">{currentStep.helperText}</p>
                  )}

                  <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-xs leading-6 text-[#334155]">
                    {prelander.consent.text}
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#0B1B3F]">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1]"
                    />
                    <span>
                      {prelander.consent.checkboxLabel}{" "}
                      <Link href="/privacy-policy" target="_blank" className="underline text-[#2563EB]">
                        Privacy Policy
                      </Link>{" "}
                      &amp;{" "}
                      <Link
                        href="/terms-and-conditions"
                        target="_blank"
                        className="underline text-[#2563EB]"
                      >
                        Terms &amp; Conditions
                      </Link>
                      .
                    </span>
                  </label>

                  {state.status === "error" && state.message && (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {state.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isPending || !consentChecked}
                    className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-base font-bold text-white shadow-md transition-opacity disabled:opacity-50"
                    style={{ backgroundColor: prelander.color }}
                  >
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    {isPending ? "Submitting..." : "Submit Request"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#0B1B3F]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Benefits Row */}
      <section className="bg-white py-12">
        <div className="mx-auto grid max-w-4xl gap-5 px-4 sm:grid-cols-3">
          {prelander.benefits.map((b) => {
            const Icon = getIcon(b.icon);
            return (
              <div
                key={b.title}
                className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: hexToRgba(prelander.color, 0.14), color: prelander.color }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-[#0B1B3F]">{b.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-[#475569]">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works in 3 Steps */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-heading text-2xl font-extrabold text-[#0B1B3F]">
            {prelander.howItWorks.title}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {prelander.howItWorks.steps.map((s) => (
              <div key={s.number} className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold text-white"
                  style={{ backgroundColor: prelander.color }}
                >
                  {s.number}
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-[#0B1B3F]">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#475569]">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E2E8F0] bg-white py-12">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center font-heading text-2xl font-extrabold text-[#0B1B3F]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {prelander.faq.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4"
              >
                <summary className="cursor-pointer font-heading text-sm font-bold text-[#0B1B3F]">
                  {item.question}
                </summary>
                <p className="mt-2.5 text-sm leading-6 text-[#475569]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
