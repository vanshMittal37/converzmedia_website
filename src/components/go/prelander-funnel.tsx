"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import { TurnstileWidget } from "@/components/turnstile-widget";
import type { PrelanderContent } from "@/lib/schemas";
import { getIcon } from "@/lib/icons";
import { hexToRgba } from "@/lib/utils";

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

export function PrelanderFunnel({
  prelander,
  turnstileSiteKey,
}: {
  prelander: PrelanderContent;
  turnstileSiteKey?: string;
}) {
  const storageKey = `cm_prelander_${prelander.slug}`;
  const [submitStatus, setSubmitStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [honeypot, setHoneypot] = React.useState("");
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const [turnstileResetKey, setTurnstileResetKey] = React.useState(0);
  const isPending = submitStatus === "submitting";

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
    if (submitStatus === "success") {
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
  }, [started, stepIndex, answers, storageKey, submitStatus, prelander.slug]);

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

  function resetTurnstile() {
    setTurnstileToken("");
    setTurnstileResetKey((prev) => prev + 1);
  }

  async function handleFinalSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    if (!consentChecked) {
      setSubmitStatus("error");
      setSubmitError("Please agree to the consent terms before submitting.");
      return;
    }

    const fullName = (answers.full_name ?? "").trim();
    const email = (answers.email ?? "").trim();
    const phone = (answers.phone ?? "").trim();

    if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, "").length < 7) {
      setSubmitStatus("error");
      setSubmitError("Please go back and ensure your name, email, and phone number are valid.");
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setSubmitStatus("error");
      setSubmitError("Please complete the security verification check before submitting.");
      return;
    }

    setSubmitStatus("submitting");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "prelander",
          data: {
            slug: prelander.slug,
            full_name: fullName,
            email,
            phone,
            consent: true,
            fax_number: honeypot,
            turnstileToken,
            answers,
            utmParams,
          },
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        setSubmitStatus("error");
        setSubmitError(result?.message || "We could not submit your request right now. Please try again.");
        resetTurnstile();
        return;
      }

      setAnswers({});
      setConsentChecked(false);
      setHoneypot("");
      resetTurnstile();
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
      setSubmitError("A network error occurred while submitting your request. Please try again.");
      resetTurnstile();
    }
  }

  if (submitStatus === "success") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
          style={{ backgroundColor: hexToRgba(prelander.color, 0.14), color: prelander.color }}
        >
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-heading text-3xl font-extrabold text-[#17171A]">
          {prelander.thankYou.title}
        </h1>
        <p className="mt-3 text-base leading-7 text-[#5B5650]">{prelander.thankYou.description}</p>
        <p className="mt-4 rounded-xl border border-[#E7DDD1] bg-[#FBF6F0] p-4 text-xs text-[#756E66]">
          {prelander.thankYou.note}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero OR Active Multi-Step Funnel */}
      <section
        className="border-b border-[#E7DDD1] py-10 sm:py-16"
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
              <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#17171A] sm:text-5xl">
                {prelander.hero.title}
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-[#5B5650]">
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
                    className="h-14 flex-1 rounded-xl border-2 border-[#D8CCC0] bg-white px-4 text-center text-lg font-semibold text-[#17171A] focus:outline-none sm:text-left"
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
                  <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#E7DDD1] bg-white p-6 shadow-sm">
                    <label
                      htmlFor="hero_loan_slider"
                      className="text-xs font-bold uppercase tracking-wider text-[#756E66]"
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
                      className="mt-5 h-2 w-full cursor-pointer accent-[#F07A1A]"
                    />
                    <div className="mt-2 flex justify-between text-xs text-[#756E66]">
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
            <div className="rounded-3xl border border-[#E7DDD1] bg-white p-6 shadow-[0_12px_32px_-16px_rgba(14,14,16,0.14)] sm:p-8">
              <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#756E66]">
                <span>
                  Step {stepIndex + 1} of {totalSteps}
                </span>
                <span style={{ color: prelander.color }}>{progress}%</span>
              </div>
              <div className="mb-7 h-2 w-full overflow-hidden rounded-full bg-[#F5ECE1]">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: `${progress}%`, backgroundColor: prelander.color }}
                />
              </div>

              {currentStep && currentStep.inputType !== "consent" ? (
                <form onSubmit={handleNext}>
                  <h2 className="font-heading text-2xl font-extrabold text-[#17171A] sm:text-3xl">
                    {currentStep.question}
                  </h2>
                  {currentStep.helperText && (
                    <p className="mt-2 text-sm text-[#756E66]">{currentStep.helperText}</p>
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
                            className="flex min-h-[56px] items-center justify-between rounded-2xl border-2 px-5 py-3.5 text-left text-sm font-bold text-[#17171A] transition-colors hover:bg-[#FBF6F0]"
                            style={{
                              borderColor: selected ? prelander.color : "#E7DDD1",
                              backgroundColor: selected ? hexToRgba(prelander.color, 0.08) : "#FFFFFF",
                            }}
                          >
                            <span>{opt}</span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#756E66]" aria-hidden="true" />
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
                        className="h-14 w-full rounded-xl border-2 border-[#D8CCC0] px-4 text-lg font-medium text-[#17171A] focus:outline-none"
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
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#756E66] hover:text-[#17171A]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                </form>
              ) : (
                /* Final Consent & Submit Step */
                <form onSubmit={handleFinalSubmit} noValidate className="space-y-5">
                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="go_fax">Fax</label>
                    <input
                      id="go_fax"
                      name="fax_number"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <h2 className="font-heading text-2xl font-extrabold text-[#17171A]">
                    {currentStep?.question}
                  </h2>
                  {currentStep?.helperText && (
                    <p className="text-sm text-[#756E66]">{currentStep.helperText}</p>
                  )}

                  <div className="rounded-2xl border border-[#D8CCC0] bg-[#FBF6F0] p-4 text-xs leading-6 text-[#3F3B36]">
                    {prelander.consent.text}
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#17171A]">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#D8CCC0]"
                    />
                    <span>
                      {prelander.consent.checkboxLabel}{" "}
                      <Link href="/privacy-policy" target="_blank" className="underline text-[#F07A1A]">
                        Privacy Policy
                      </Link>{" "}
                      &amp;{" "}
                      <Link
                        href="/terms-and-conditions"
                        target="_blank"
                        className="underline text-[#F07A1A]"
                      >
                        Terms &amp; Conditions
                      </Link>
                      .
                    </span>
                  </label>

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

                  {submitStatus === "error" && submitError && (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isPending || !consentChecked}
                    className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl text-base font-bold text-white shadow-md transition-opacity disabled:opacity-50"
                    style={{ backgroundColor: prelander.color }}
                  >
                    {isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Lock className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isPending ? "Submitting..." : "Submit Request"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#756E66] hover:text-[#17171A]"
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
                className="flex items-start gap-3 rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] p-5"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: hexToRgba(prelander.color, 0.14), color: prelander.color }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-[#17171A]">{b.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-[#5B5650]">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works in 3 Steps */}
      <section className="border-t border-[#E7DDD1] bg-[#FBF6F0] py-12">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-heading text-2xl font-extrabold text-[#17171A]">
            {prelander.howItWorks.title}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {prelander.howItWorks.steps.map((s) => (
              <div key={s.number} className="rounded-2xl border border-[#E7DDD1] bg-white p-6">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold text-white"
                  style={{ backgroundColor: prelander.color }}
                >
                  {s.number}
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-[#17171A]">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#5B5650]">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E7DDD1] bg-white py-12">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center font-heading text-2xl font-extrabold text-[#17171A]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {prelander.faq.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] px-5 py-4"
              >
                <summary className="cursor-pointer font-heading text-sm font-bold text-[#17171A]">
                  {item.question}
                </summary>
                <p className="mt-2.5 text-sm leading-6 text-[#5B5650]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
