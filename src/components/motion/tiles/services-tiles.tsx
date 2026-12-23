"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { TileEntrance } from "./entrances";
import { CounterRoll } from "./tile-effects";
import { cn } from "@/lib/utils";

/* ---------------- 1. Lead Type Micro-Icons (3) ---------------- */
export function LeadTypeMicroIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-6 w-6", className);

  if (index === 0) {
    // Lock closes
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <motion.path
          d="M9 11V8a4 4 0 018 0v3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          animate={active ? { y: [-2.2, 0.2, 0.2, -2.2] } : undefined}
          transition={{ duration: 2.6, repeat: Infinity, times: [0, 0.35, 0.75, 1] }}
        />
        <rect x="6" y="11" width="14" height="11" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <circle cx="13" cy="16.5" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  if (index === 1) {
    // Two arrows split
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <path d="M13 21v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <motion.path
          d="M13 14L6 7m0 0h5m-5 0v5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={active ? { x: [0, -1.8, 0], y: [0, -1.5, 0] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M13 14l7-7m0 0h-5m5 0v5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={active ? { x: [0, 1.8, 0], y: [0, -1.5, 0] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    );
  }
  // Funnel filters dots
  return (
    <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
      <path d="M4 6h18l-7 8v6l-4 2v-8L4 6z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      {[9, 13, 17].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy="3"
          r="1.3"
          fill="currentColor"
          animate={active ? { y: [0, 10, 18], opacity: [1, 1, 0] } : { opacity: 0.7 }}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.45, ease: "easeIn" }}
        />
      ))}
    </svg>
  );
}

/* ---------------- 2. Delivery Methods Micro-Icons (4) ---------------- */
export function DeliveryMicroIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-6 w-6", className);

  if (index === 0) {
    // Lightning flash
    return (
      <motion.svg
        viewBox="0 0 26 26"
        fill="none"
        className={cls}
        animate={active ? { opacity: [0.55, 1, 0.55], scale: [0.95, 1.1, 0.95] } : undefined}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <path d="M14.5 2.5L5.5 14h6.5l-1 9.5L20 12h-6.5l1-9.5z" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.2" strokeLinejoin="round" />
      </motion.svg>
    );
  }
  if (index === 1) {
    // Envelope sends
    return (
      <motion.svg
        viewBox="0 0 26 26"
        fill="none"
        className={cls}
        animate={active ? { x: [-2, 3, -2], y: [1, -1.5, 1] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <rect x="3" y="6" width="20" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
        <path d="M3 8l10 7 10-7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    );
  }
  if (index === 2) {
    // Code brackets blink
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <path d="M9 7l-5 6 5 6M17 7l5 6-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <motion.line
          x1="14.5"
          y1="6"
          x2="11.5"
          y2="20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          animate={active ? { opacity: [0.15, 1, 0.15] } : { opacity: 1 }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      </svg>
    );
  }
  // Database fills
  return (
    <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
      <ellipse cx="13" cy="6.5" rx="8" ry="3" stroke="currentColor" strokeWidth="1.9" />
      <path d="M5 6.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" stroke="currentColor" strokeWidth="1.9" />
      <motion.ellipse
        cx="13"
        cy="13"
        rx="8"
        ry="3"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="currentColor"
        animate={active ? { fillOpacity: [0.05, 0.35, 0.05] } : { fillOpacity: 0.2 }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
    </svg>
  );
}

/* ---------------- 3. Delivery Methods Grid w/ E5 + Flowing Data Packets -> CRM ---------------- */
export function DeliveryFlowGrid({
  methods,
}: {
  methods: { title: string; description: string }[];
}) {
  const active = !useReducedMotion();
  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {methods.map((method, idx) => (
          <TileEntrance key={method.title} variant="E5" index={idx} stagger={0.12}>
            <div className="relative flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="theme-icon-chip mb-4 flex h-11 w-11 items-center justify-center rounded-xl">
                <DeliveryMicroIcon index={idx} />
              </div>
              <h4 className="font-heading text-base font-bold text-[#0B1B3F]">{method.title}</h4>
              <p className="mt-1.5 text-sm leading-6 text-[#475569]">{method.description}</p>
            </div>
          </TileEntrance>
        ))}
      </div>

      {/* Animated data packets flowing from the 4 methods into a CRM box */}
      <div className="relative flex flex-col items-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 56"
          className="hidden h-14 w-full max-w-[960px] lg:block"
          fill="none"
        >
          {[100, 300, 500, 700].map((x, i) => (
            <g key={x}>
              <path
                d={`M${x} 0 C${x} 32, 400 24, 400 54`}
                stroke="#99F6E4"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              {active && (
                <motion.circle
                  r="4"
                  fill="#0D9488"
                  initial={{ opacity: 0 }}
                  animate={{
                    cx: [x, x, 400, 400],
                    cy: [0, 22, 34, 54],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: "easeInOut",
                  }}
                />
              )}
            </g>
          ))}
        </svg>

        <div className="inline-flex items-center gap-3 rounded-2xl border border-[#0D9488]/40 bg-[#0B1B3F] px-6 py-3 text-white shadow-lg">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#5EEAD4]">
            Advertiser CRM
          </span>
          <span className="text-xs text-slate-300">Live validated routing</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4. Media Buying Micro-Icons (5) ---------------- */
export function MediaBuyingMicroIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-6 w-6", className);

  switch (index) {
    case 0:
      // Cart fills
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <path d="M3 5h3l2.2 11h11l2.3-8H7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <motion.rect
            x="9.5"
            y="9.5"
            width="8"
            height="4"
            rx="1"
            fill="currentColor"
            animate={active ? { scaleX: [0.2, 1, 0.2] } : { scaleX: 1 }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ originX: "9.5px" }}
          />
          <circle cx="10" cy="20.5" r="1.5" fill="currentColor" />
          <circle cx="18" cy="20.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case 1:
      // A/B split toggles
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <motion.rect
            x="3"
            y="6"
            width="8.5"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="currentColor"
            animate={active ? { fillOpacity: [0.35, 0.04, 0.35] } : { fillOpacity: 0.2 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.rect
            x="14.5"
            y="6"
            width="8.5"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="currentColor"
            animate={active ? { fillOpacity: [0.04, 0.35, 0.04] } : { fillOpacity: 0.1 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      );
    case 2:
      // Target hits bullseye
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <circle cx="13" cy="13" r="9" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="13" cy="13" r="5" stroke="currentColor" strokeWidth="1.7" />
          <motion.circle
            cx="13"
            cy="13"
            r="2.2"
            fill="currentColor"
            animate={active ? { scale: [0.7, 1.4, 0.7] } : undefined}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ originX: "13px", originY: "13px" }}
          />
        </svg>
      );
    case 3:
      // Coin slider moves
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <line x1="4" y1="13" x2="22" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
          <motion.circle
            cy="13"
            r="4.2"
            fill="currentColor"
            animate={active ? { cx: [8, 18, 8] } : { cx: 13 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      );
    default:
      // Page scrolls
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <rect x="5" y="3" width="16" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
          <motion.g
            animate={active ? { y: [-2, 4, -2] } : undefined}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <line x1="9" y1="9" x2="17" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="9" y1="13" x2="15" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </motion.g>
        </svg>
      );
  }
}

/* ---------------- 5. CPI Feature Micro-Icons (3) ---------------- */
export function CpiFeatureMicroIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-6 w-6", className);

  if (index === 0) {
    // Download arrow drops into phone
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <rect x="6" y="3" width="14" height="20" rx="2.8" stroke="currentColor" strokeWidth="1.9" />
        <motion.g
          animate={active ? { y: [-2, 2.5, -2] } : undefined}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M13 8v6.5M10 12l3 3 3-3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </svg>
    );
  }
  if (index === 1) {
    // Flag waves
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <line x1="6" y1="4" x2="6" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <motion.path
          d="M6 5h13l-2.5 4.5L19 14H6V5z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.18"
          animate={active ? { skewY: [-4, 4, -4] } : undefined}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "6px", originY: "9.5px" }}
        />
      </svg>
    );
  }
  // Bug gets crossed out
  return (
    <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
      <rect x="9" y="8" width="8" height="11" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6 12h3M17 12h3M6 16h3M17 16h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <motion.line
        x1="4"
        y1="4"
        x2="22"
        y2="22"
        stroke="#EF4444"
        strokeWidth="2.3"
        strokeLinecap="round"
        initial={{ pathLength: active ? 0 : 1 }}
        animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
        transition={{ duration: 2.6, repeat: Infinity, times: [0, 0.35, 0.8, 1] }}
      />
    </svg>
  );
}

/* ---------------- 6. Campaign Management StickyStory w/ Progress Line & Counting Step Numbers ---------------- */
export function CampaignStickyCounter({
  steps,
}: {
  steps: { number: string; title: string; description: string; image: string; imageAlt: string }[];
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [active, setActive] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 60%"],
  });
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActive(idx);
  });

  return (
    <div ref={ref} className="grid items-start gap-12 lg:grid-cols-12">
      <div className="relative pl-8 lg:col-span-6">
        {/* Progress line */}
        <div className="absolute bottom-2 left-2.5 top-2 w-1 rounded-full bg-[#E2E8F0]">
          <motion.div
            className="w-full rounded-full bg-gradient-to-b from-[#0D9488] via-[#10B981] to-[#06B6D4]"
            style={{ height: prefersReduced ? "100%" : progressHeight }}
          />
        </div>

        <div className="space-y-5">
          {steps.map((step, idx) => {
            const isActive = idx === active;
            const passed = idx <= active;
            return (
              <div
                key={step.number}
                onMouseEnter={() => setActive(idx)}
                className={cn(
                  "relative cursor-pointer rounded-2xl border p-6 transition-all duration-300",
                  isActive
                    ? "border-[#0D9488] bg-white shadow-[0_18px_40px_-20px_rgba(13,148,136,0.35)]"
                    : passed
                      ? "border-[#99F6E4] bg-[#F0FDFA]/50"
                      : "border-[#E2E8F0] bg-[#F8FAFC] opacity-75"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border-2 border-white transition-colors",
                    isActive
                      ? "bg-[#0D9488] shadow-[0_0_12px_rgba(13,148,136,0.7)]"
                      : passed
                        ? "bg-[#10B981]"
                        : "bg-[#CBD5E1]"
                  )}
                />
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg font-extrabold text-[#0D9488]">
                    <CounterRoll value={step.number} delay={idx * 0.08} />
                  </span>
                  <h3 className="font-heading text-xl font-extrabold text-[#0B1B3F]">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pinned Visual */}
      <div className="sticky top-28 hidden lg:col-span-6 lg:block">
        <div className="relative h-[460px] overflow-hidden rounded-3xl border border-[#CCFBF1] bg-[#0B1B3F] shadow-2xl">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={false}
              animate={{ opacity: idx === active ? 1 : 0, scale: idx === active ? 1 : 1.04 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={step.image}
                alt={step.imageAlt}
                fill
                sizes="45vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(11,27,63,0.18) 0%, rgba(11,27,63,0.88) 100%)",
                }}
              />
              <div className="absolute bottom-7 left-7 right-7">
                <span className="inline-flex rounded-full bg-[#0D9488] px-3 py-1 font-mono text-xs font-bold text-white">
                  Step {step.number}
                </span>
                <h4 className="mt-2 font-heading text-2xl font-extrabold text-white">
                  {step.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
