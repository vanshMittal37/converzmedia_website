"use client";

import * as React from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { TileEntrance } from "./entrances";
import { cn } from "@/lib/utils";

/* ---------------- Four Pillars Micro-Icons ---------------- */
export function PillarMicroIcon({ index, className }: { index: number; className?: string }) {
  const prefersReduced = useReducedMotion();
  const active = !prefersReduced;
  const cls = cn("h-7 w-7", className);

  if (index === 0) {
    // Data bars rise
    return (
      <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
        {[
          { x: 4, h: 9 },
          { x: 11.5, h: 15 },
          { x: 19, h: 20 },
        ].map((b, i) => (
          <motion.rect
            key={b.x}
            x={b.x}
            y={24 - b.h}
            width="4.5"
            height={b.h}
            rx="1.5"
            fill="currentColor"
            animate={active ? { scaleY: [0.35, 1, 0.72, 1] } : undefined}
            transition={{ duration: 2.3, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
            style={{ originY: "24px" }}
          />
        ))}
      </svg>
    );
  }
  if (index === 1) {
    // Play button pulses
    return (
      <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
        <motion.circle
          cx="14"
          cy="14"
          r="10.5"
          stroke="currentColor"
          strokeWidth="1.9"
          animate={active ? { scale: [1, 1.12, 1], opacity: [0.65, 1, 0.65] } : undefined}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M11.5 9.5l7.5 4.5-7.5 4.5v-9z"
          fill="currentColor"
          animate={active ? { scale: [1, 1.08, 1] } : undefined}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "14px", originY: "14px" }}
        />
      </svg>
    );
  }
  if (index === 2) {
    // Paint brush stroke draws
    return (
      <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
        <motion.path
          d="M4 21c3.5-4.5 7.5 2 11.5-2.5S20.5 7 24 6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: active ? 0 : 1 }}
          animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, times: [0, 0.45, 0.8, 1], ease: "easeInOut" }}
        />
        <motion.circle
          cx="24"
          cy="6"
          r="2.2"
          fill="#67E8F9"
          animate={active ? { scale: [0.7, 1.25, 0.7] } : undefined}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </svg>
    );
  }
  // Trophy shines
  return (
    <svg viewBox="0 0 28 28" fill="none" className={cls} aria-hidden="true">
      <path
        d="M8 6h12v6a6 6 0 01-12 0V6zM8 8H5a3 3 0 003 4M20 8h3a3 3 0 01-3 4M14 18v4M10 22h8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        d="M21 3l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"
        fill="#67E8F9"
        animate={active ? { opacity: [0.2, 1, 0.2], scale: [0.7, 1.2, 0.7] } : { opacity: 1 }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "21px", originY: "5.8px" }}
      />
    </svg>
  );
}

/* ---------------- Our Values Micro-Icons ---------------- */
export function ValueMicroIcon({ index, className }: { index: number; className?: string }) {
  const prefersReduced = useReducedMotion();
  const active = !prefersReduced;
  const cls = cn("h-6 w-6", className);

  if (index === 0) {
    // Eye blinks
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <motion.path
          d="M2.5 13s4-6.5 10.5-6.5S23.5 13 23.5 13s-4 6.5-10.5 6.5S2.5 13 2.5 13z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
          animate={active ? { scaleY: [1, 1, 0.15, 1, 1] } : undefined}
          transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.42, 0.5, 0.58, 1] }}
          style={{ originY: "13px" }}
        />
        <circle cx="13" cy="13" r="3" fill="currentColor" />
      </svg>
    );
  }
  if (index === 1) {
    // Diamond sparkles
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <path d="M6 6h14l4 5-11 11L2 11l4-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M2 11h22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" />
        <motion.path
          d="M19 3l.7 1.7 1.7.7-1.7.7L19 7.8l-.7-1.7-1.7-.7 1.7-.7L19 3z"
          fill="currentColor"
          animate={active ? { opacity: [0.2, 1, 0.2], scale: [0.7, 1.25, 0.7] } : { opacity: 1 }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ originX: "19px", originY: "5.4px" }}
        />
      </svg>
    );
  }
  if (index === 2) {
    // Shield fills
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        <motion.path
          d="M13 3l8 3.5v6c0 5-3.4 9.2-8 10.5-4.6-1.3-8-5.5-8-10.5v-6L13 3z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
          animate={active ? { fillOpacity: [0.05, 0.32, 0.05] } : { fillOpacity: 0.18 }}
          fill="currentColor"
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <path d="M9.5 13l2.4 2.4L16.8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  // Handshake closes
  return (
    <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
      <motion.path
        d="M3 12l4-4 5 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={active ? { x: [-1.5, 0.6, -1.5] } : undefined}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M23 12l-4-4-6 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={active ? { x: [1.5, -0.6, 1.5] } : undefined}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <path d="M7 15l4 4a2.5 2.5 0 003.5 0l4.5-4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------------- Horizontal Timeline w/ E9 Border Draw & Scroll-Traveling Glowing Dot ---------------- */
export function AboutHorizontalTimeline({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(prefersReduced ? steps.length - 1 : 0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"],
  });

  const dotLeft = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (prefersReduced) return;
    const idx = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActiveIndex(idx);
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop Horizontal Track + Glowing Dot */}
      <div className="relative mb-8 hidden px-6 lg:block">
        <div className="relative h-1 w-full rounded-full bg-[#CBD5E1]">
          <motion.div
            className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-[#1B3A63] via-[#0EA5A9] to-[#0EA5A9]"
            style={{ scaleX: prefersReduced ? 1 : lineScaleX, width: "100%" }}
          />
          {!prefersReduced && (
            <motion.span
              aria-hidden="true"
              style={{ left: dotLeft }}
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#0EA5A9] shadow-[0_0_18px_4px_rgba(14,165,169,0.65)]"
            />
          )}
        </div>
      </div>

      {/* Steps Grid with E9 Border Draw */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => {
          const lit = idx <= activeIndex;
          return (
            <TileEntrance
              key={step.number}
              variant="E9"
              index={idx}
              stagger={0.14}
              accentColor={lit ? "#0EA5A9" : "#1B3A63"}
            >
              <div
                className={cn(
                  "flex h-full flex-col rounded-[22px] border bg-white p-7 transition-all duration-500",
                  lit
                    ? "border-[#0EA5A9]/50 shadow-[0_18px_40px_-20px_rgba(14,165,169,0.35)]"
                    : "border-[#E2E8F0] shadow-sm"
                )}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-extrabold transition-colors duration-500",
                      lit
                        ? "bg-gradient-to-br from-[#1B3A63] to-[#0EA5A9] text-white shadow-md"
                        : "bg-[#ECFEFF] text-[#1B3A63]"
                    )}
                  >
                    {step.number}
                  </span>
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition-all duration-500",
                      lit ? "bg-[#0EA5A9] shadow-[0_0_10px_#0EA5A9]" : "bg-[#CBD5E1]"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-heading text-xl font-extrabold text-[#0B1F3A]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-[#475569]">{step.description}</p>
              </div>
            </TileEntrance>
          );
        })}
      </div>
    </div>
  );
}
