"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { TileEntrance } from "./entrances";
import { cn } from "@/lib/utils";

/* ---------------- 1. Quality: Vertical Validation Pipeline w/ Glowing Lead Dot & Red Bot Block ---------------- */
export function QualityVerticalPipeline({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = React.useState(prefersReduced ? steps.length - 1 : -1);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });

  const dotTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (prefersReduced) return;
    const idx = Math.floor(v * steps.length + 0.15) - 0;
    setActiveIdx(Math.min(steps.length - 1, Math.max(-1, idx)));
  });

  return (
    <div ref={ref} className="relative mx-auto max-w-3xl pl-12 sm:pl-16">
      {/* Vertical track */}
      <div className="absolute bottom-4 left-4 top-4 w-1 rounded-full bg-[#D8CCC0] sm:left-6">
        <motion.div
          className="w-full origin-top rounded-full bg-gradient-to-b from-[#F07A1A] via-[#F07A1A] to-[#F07A1A]"
          style={{ height: "100%", scaleY: prefersReduced ? 1 : lineScaleY }}
        />
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            style={{ top: dotTop }}
            className="absolute left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#F07A1A] shadow-[0_0_18px_5px_rgba(240,122,26,0.65)]"
          />
        )}
      </div>

      <div className="space-y-6">
        {steps.map((step, idx) => {
          const passed = idx <= activeIdx;
          const isFraudStage = idx === 3 || step.title.toLowerCase().includes("fraud");

          return (
            <div
              key={step.number}
              className={cn(
                "relative flex flex-col gap-3 rounded-3xl border p-6 transition-all duration-500 sm:flex-row sm:items-center sm:justify-between sm:p-7",
                passed
                  ? "border-[#F07A1A]/60 bg-[#F5ECE1]/65 shadow-[0_18px_36px_-22px_rgba(240,122,26,0.35)]"
                  : "border-[#E7DDD1] bg-white shadow-sm"
              )}
            >
              {/* Node marker */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[41px] top-7 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-xs font-extrabold transition-all duration-500 sm:-left-[51px]",
                  passed
                    ? "bg-[#F07A1A] text-white shadow-[0_0_14px_rgba(240,122,26,0.55)]"
                    : "bg-[#E7DDD1] text-[#5B5650]"
                )}
              >
                {passed ? "✓" : step.number}
              </span>

              <div className="flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#F07A1A]">
                    STAGE {step.number}
                  </span>
                  {passed && (
                    <span className="rounded-full bg-[#F07A1A]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#F07A1A]">
                      Cleared
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-[#17171A]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#5B5650]">{step.description}</p>
              </div>

              {/* Fraud stage red bot blocked visual */}
              {isFraudStage && (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-500">
                  <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7" aria-hidden="true">
                    <rect x="6" y="9" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="11" cy="14.5" r="1.4" fill="currentColor" />
                    <circle cx="17" cy="14.5" r="1.4" fill="currentColor" />
                    <path d="M14 5v4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    <motion.line
                      x1="4"
                      y1="4"
                      x2="24"
                      y2="24"
                      stroke="#DC2626"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: prefersReduced ? 1 : 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.65, delay: 0.25 }}
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 2. Publisher Traffic Standards Micro-Icons (4) ---------------- */
export function PublisherStandardIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-6 w-6", className);

  if (index === 0) {
    // Eye approves
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <path d="M2.5 13s4-6 10.5-6 10.5 6 10.5 6-4 6-10.5 6-10.5-6-10.5-6z" stroke="currentColor" strokeWidth="1.8" />
        <motion.path
          d="M9.5 13l2.3 2.3L16.5 10.5"
          stroke="#F07A1A"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: active ? 0 : 1 }}
          animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
          transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.35, 0.8, 1] }}
        />
      </svg>
    );
  }
  if (index === 1) {
    // Gift crossed out
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <rect x="5" y="11" width="16" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 8h18v3H4V8zM13 8v13" stroke="currentColor" strokeWidth="1.8" />
        <motion.line
          x1="4"
          y1="4"
          x2="22"
          y2="22"
          stroke="#EF4444"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: active ? 0 : 1 }}
          animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
          transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.35, 0.8, 1] }}
        />
      </svg>
    );
  }
  if (index === 2) {
    // Bot blocked
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <rect x="6" y="8" width="14" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="10.5" cy="13.5" r="1.2" fill="currentColor" />
        <circle cx="15.5" cy="13.5" r="1.2" fill="currentColor" />
        <motion.circle
          cx="13"
          cy="13"
          r="10"
          stroke="#EF4444"
          strokeWidth="2"
          animate={active ? { scale: [0.92, 1.05, 0.92] } : undefined}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>
    );
  }
  // Tag attaches
  return (
    <motion.svg
      viewBox="0 0 26 26"
      fill="none"
      className={cls}
      animate={active ? { rotate: [-6, 6, -6] } : undefined}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path d="M4 13V5a1 1 0 011-1h8l9 9-9 9-9-9z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="9" cy="9" r="1.5" fill="currentColor" />
    </motion.svg>
  );
}

/* ---------------- 3. Zero Black Boxes (E7 zoom-out + opening box spilling light) ---------------- */
export function ZeroBlackBoxTile({
  imageSrc,
  imageAlt,
}: {
  imageSrc: string;
  imageAlt: string;
}) {
  const active = !useReducedMotion();
  return (
    <TileEntrance variant="E7">
      <div className="relative overflow-hidden rounded-3xl shadow-2xl">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={680}
          height={500}
          className="h-[420px] w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(240,122,26,0.16) 0%, rgba(14,14,16,0.84) 100%)",
          }}
        />

        {/* Animated opening box with glowing light spilling out */}
        <div className="absolute bottom-6 left-6 right-6 flex items-center gap-5 rounded-2xl border border-white/25 bg-white/15 p-5 text-white backdrop-blur-md">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            {active && (
              <motion.div
                aria-hidden="true"
                className="absolute -top-3 h-10 w-10 rounded-full bg-[#F7A23B]/65 blur-xl"
                animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.8, 1.35, 0.8] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            <svg viewBox="0 0 48 48" fill="none" className="relative h-14 w-14" aria-hidden="true">
              {/* Box base */}
              <path d="M8 22h32v18a2 2 0 01-2 2H10a2 2 0 01-2-2V22z" fill="#17171A" stroke="#F7A23B" strokeWidth="2.2" />
              {/* Spilling light beams */}
              <motion.path
                d="M14 22l-4-14h28l-4 14H14z"
                fill="url(#spill-light)"
                animate={active ? { opacity: [0.25, 0.9, 0.25] } : { opacity: 0.6 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Opening lid */}
              <motion.path
                d="M6 22l6-8h12"
                stroke="#F7A23B"
                strokeWidth="2.4"
                strokeLinecap="round"
                animate={active ? { rotate: [0, -28, 0] } : { rotate: -22 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ originX: "6px", originY: "22px" }}
              />
              <motion.path
                d="M42 22l-6-8H24"
                stroke="#F7A23B"
                strokeWidth="2.4"
                strokeLinecap="round"
                animate={active ? { rotate: [0, 28, 0] } : { rotate: 22 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ originX: "42px", originY: "22px" }}
              />
              <defs>
                <linearGradient id="spill-light" x1="24" y1="8" x2="24" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F7A23B" stopOpacity="0" />
                  <stop offset="100%" stopColor="#F7A23B" stopOpacity="0.85" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div>
            <p className="font-heading text-lg font-extrabold text-white">Zero Black Boxes</p>
            <p className="mt-1 text-xs leading-5 text-slate-200">
              Every lead carries transparent source tags and documented reconciliation steps.
            </p>
          </div>
        </div>
      </div>
    </TileEntrance>
  );
}

/* ---------------- 4. Contact Micro-Icons ---------------- */
export function ContactEnvelopeIcon({ className }: { className?: string }) {
  const active = !useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 26 26"
      fill="none"
      className={cn("h-5 w-5", className)}
      animate={active ? { x: [-1.5, 2.5, -1.5], y: [1, -1, 1] } : undefined}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <rect x="3" y="6" width="20" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
      <path d="M3 8l10 7 10-7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

export function ContactTypingBubbleIcon({ className }: { className?: string }) {
  const active = !useReducedMotion();
  return (
    <svg viewBox="0 0 26 26" fill="none" className={cn("h-5 w-5", className)} aria-hidden="true">
      <path d="M4 6.5A2.5 2.5 0 016.5 4h13A2.5 2.5 0 0122 6.5v9a2.5 2.5 0 01-2.5 2.5H11l-5 4v-4H6.5A2.5 2.5 0 014 15.5v-9z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      {[9.5, 13, 16.5].map((cx, i) => (
        <motion.circle
          key={cx}
          cx={cx}
          cy="11"
          r="1.3"
          fill="currentColor"
          animate={active ? { y: [0, -2.5, 0], opacity: [0.4, 1, 0.4] } : undefined}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </svg>
  );
}

export function ContactSocialPop({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const active = !useReducedMotion();
  return (
    <motion.div
      initial={active ? { opacity: 0, scale: 0.65, y: 8 } : { opacity: 1 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 18,
        delay: 0.15 + index * 0.12,
      }}
    >
      {children}
    </motion.div>
  );
}
