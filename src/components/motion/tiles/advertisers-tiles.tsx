"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TileEntrance } from "./entrances";
import { CounterRoll } from "./tile-effects";
import { cn } from "@/lib/utils";

/* ---------------- 1. Why Advertisers Choose Micro-Icons (6) ---------------- */
export function AdvertiserBenefitIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-6 w-6", className);

  switch (index) {
    case 0:
      // Badge check stamps
      return (
        <motion.svg
          viewBox="0 0 26 26"
          fill="none"
          className={cls}
          animate={active ? { scale: [1, 1.15, 0.94, 1] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <path d="M13 3l2.6 2.2 3.4-.3 1.1 3.2 2.9 1.7-.9 3.3.9 3.3-2.9 1.7-1.1 3.2-3.4-.3L13 23l-2.6-2.2-3.4.3-1.1-3.2L3 16.2l.9-3.3L3 9.6l2.9-1.7L7 4.7l3.4.3L13 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <motion.path
            d="M9 13l2.8 2.8L17.5 10"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: active ? 0 : 1 }}
            animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
            transition={{ duration: 2.6, repeat: Infinity, times: [0, 0.35, 0.8, 1] }}
          />
        </motion.svg>
      );
    case 1:
      // Magnifier reveals source
      return (
        <motion.svg
          viewBox="0 0 26 26"
          fill="none"
          className={cls}
          animate={active ? { x: [-1.5, 2, -1.5], y: [-1, 1.5, -1] } : undefined}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <circle cx="11.5" cy="11.5" r="6.5" stroke="currentColor" strokeWidth="1.9" />
          <motion.circle
            cx="11.5"
            cy="11.5"
            r="2.2"
            fill="currentColor"
            animate={active ? { opacity: [0.2, 1, 0.2] } : { opacity: 1 }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <path d="M16.5 16.5l5 5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </motion.svg>
      );
    case 2:
      // Lightning strike
      return (
        <motion.svg
          viewBox="0 0 26 26"
          fill="none"
          className={cls}
          animate={active ? { opacity: [0.55, 1, 0.55], y: [-1, 1, -1] } : undefined}
          transition={{ duration: 1.4, repeat: Infinity }}
          aria-hidden="true"
        >
          <path d="M14.5 2.5L5.5 14h6.5l-1 9.5L20 12h-6.5l1-9.5z" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.2" strokeLinejoin="round" />
        </motion.svg>
      );
    case 3:
      // Sliders adjust caps
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          {[8, 13, 18].map((y, i) => (
            <g key={y}>
              <line x1="4" y1={y} x2="22" y2={y} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.4" />
              <motion.circle
                cy={y}
                r="2.4"
                fill="currentColor"
                animate={active ? { cx: [8, 18, 11 + i * 2, 8] } : { cx: 13 }}
                transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.35 }}
              />
            </g>
          ))}
        </svg>
      );
    case 4:
      // Person waves
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <circle cx="11" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M4.5 21c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <motion.path
            d="M19 9c1.8-1 2.8-2.8 2.8-4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            animate={active ? { rotate: [-12, 16, -12] } : undefined}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "19px", originY: "9px" }}
          />
        </svg>
      );
    default:
      // Shield pulses
      return (
        <motion.svg
          viewBox="0 0 26 26"
          fill="none"
          className={cls}
          animate={active ? { scale: [1, 1.09, 1] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <path d="M13 3l8 3.5v6c0 5-3.4 9.2-8 10.5-4.6-1.3-8-5.5-8-10.5v-6L13 3z" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.16" strokeLinejoin="round" />
          <path d="M9.5 13l2.4 2.4L16.8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      );
  }
}

/* ---------------- 2. Onboarding in 4 Steps (E13 + connecting path + moving dot + rolling numbers) ---------------- */
export function OnboardingCurtainPath({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  const active = !useReducedMotion();
  return (
    <div className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-[8%] right-[8%] top-[44px] hidden h-5 w-[84%] lg:block"
      >
        <path d="M0 9 H1000" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="6 6" fill="none" />
        <motion.path
          d="M0 9 H1000"
          stroke="url(#onboard-grad)"
          strokeWidth="3"
          fill="none"
          initial={active ? { pathLength: 0 } : { pathLength: 1 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.3, ease: "easeInOut" }}
        />
        {active && (
          <motion.circle
            cy="9"
            r="6"
            fill="#0B63F6"
            stroke="#FFFFFF"
            strokeWidth="2"
            animate={{ cx: [0, 1000] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <defs>
          <linearGradient id="onboard-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#0A1F44" />
            <stop offset="50%" stopColor="#0B63F6" />
            <stop offset="100%" stopColor="#0B63F6" />
          </linearGradient>
        </defs>
      </svg>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <TileEntrance key={step.number} variant="E13" index={idx} stagger={0.14}>
            <div className="relative flex h-full flex-col rounded-3xl border border-[#DCE9FF] bg-white p-7 shadow-sm transition-shadow hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A1F44] to-[#0B63F6] text-lg font-extrabold text-white shadow-md">
                <CounterRoll value={step.number} delay={idx * 0.14} />
              </div>
              <h3 className="font-heading text-xl font-extrabold text-[#0A1F44]">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-6 text-[#475569]">{step.description}</p>
            </div>
          </TileEntrance>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 3. Mini Sparkline inside Reporting Cards ---------------- */
export function MiniSparkline({ variant = 0 }: { variant?: number }) {
  const active = !useReducedMotion();
  const paths = [
    "M2 22 L18 16 L34 19 L50 10 L66 12 L82 4 L98 7",
    "M2 18 L18 20 L34 12 L50 14 L66 8 L82 10 L98 3",
    "M2 20 L18 14 L34 16 L50 8 L66 11 L82 6 L98 5",
  ];
  const d = paths[variant % paths.length] ?? paths[0]!;
  return (
    <svg viewBox="0 0 100 26" className="mt-3 h-6 w-28 text-[#60A5FA]" fill="none" aria-hidden="true">
      <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: active ? 0 : 1 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.1, delay: variant * 0.15, ease: "easeOut" }}
      />
    </svg>
  );
}

/* ---------------- 4. Animated FAQ (E12 slide-in + smooth height + plus->cross) ---------------- */
export function AnimatedFaqList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <TileEntrance
              key={item.question}
              variant="E12"
              index={idx}
              direction={idx % 2 === 0 ? "left" : "right"}
              stagger={0.09}
            >
              <div
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-colors",
                  isOpen ? "border-[#0B63F6]/40 shadow-sm" : "border-[#E2E8F0]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-base font-bold text-[#0A1F44]">
                    {item.question}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: prefersReduced ? 0 : 0.25, ease: "easeOut" }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-lg font-bold text-[#0B63F6]"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={prefersReduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm leading-7 text-[#475569]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TileEntrance>
          );
        })}
      </div>
    </>
  );
}
