"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TileEntrance } from "./entrances";
import { cn } from "@/lib/utils";

/* ---------------- 1. Top Strip Micro-Icons (3) ---------------- */
export function PublisherStripIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-5 w-5", className);

  if (index === 0) {
    // Leaf grows
    return (
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        className={cls}
        animate={active ? { scale: [0.85, 1.12, 0.85], rotate: [-4, 4, -4] } : undefined}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <path d="M5 19c0-8 5.5-14 14-14 0 8.5-6 14-14 14z" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.2" strokeLinejoin="round" />
        <path d="M5 19l9-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </motion.svg>
    );
  }
  if (index === 1) {
    // Checklist ticks
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
        {[8, 13, 18].map((y, i) => (
          <g key={y}>
            <motion.path
              d={`M4 ${y}l1.8 1.8L9 ${y - 2}`}
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: active ? 0 : 1 }}
              animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
              transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.35 }}
            />
            <line x1="12" y1={y} x2="20" y2={y} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.6" />
          </g>
        ))}
      </svg>
    );
  }
  // Chat bubble pops
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={cls}
      animate={active ? { scale: [1, 1.16, 0.96, 1] } : undefined}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path d="M4 6a2.5 2.5 0 012.5-2.5h11A2.5 2.5 0 0120 6v8a2.5 2.5 0 01-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 014 14V6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="9" cy="10" r="1.2" fill="currentColor" />
      <circle cx="12.5" cy="10" r="1.2" fill="currentColor" />
      <circle cx="16" cy="10" r="1.2" fill="currentColor" />
    </motion.svg>
  );
}

/* ---------------- 2. Why Publish With Us Micro-Icons (6) ---------------- */
export function PublisherBenefitIcon({ index, className }: { index: number; className?: string }) {
  const active = !useReducedMotion();
  const cls = cn("h-6 w-6", className);

  switch (index) {
    case 0:
      // Dollar coin spins
      return (
        <motion.svg
          viewBox="0 0 26 26"
          fill="none"
          className={cls}
          animate={active ? { rotateY: [0, 360] } : undefined}
          transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
          style={{ transformPerspective: 200 }}
          aria-hidden="true"
        >
          <circle cx="13" cy="13" r="9" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.14" />
          <path d="M13 7.5v11M15.8 10c-.4-1.1-1.5-1.7-2.8-1.7-1.6 0-2.8.8-2.8 2s1.2 1.8 2.8 2.1c1.6.3 2.8.9 2.8 2.2s-1.2 2.1-2.8 2.1c-1.4 0-2.5-.6-2.9-1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </motion.svg>
      );
    case 1:
      // Clock hands sweep
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <circle cx="13" cy="13" r="9" stroke="currentColor" strokeWidth="1.9" />
          <motion.line
            x1="13"
            y1="13"
            x2="13"
            y2="7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            animate={active ? { rotate: [0, 360] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            style={{ originX: "13px", originY: "13px" }}
          />
          <line x1="13" y1="13" x2="17" y2="14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 2:
      // Star sparkles
      return (
        <motion.svg
          viewBox="0 0 26 26"
          fill="none"
          className={cls}
          animate={active ? { scale: [0.9, 1.15, 0.9], rotate: [0, 12, 0] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <path d="M13 3l2.6 6.4L22 12l-6.4 2.6L13 21l-2.6-6.4L4 12l6.4-2.6L13 3z" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.18" strokeLinejoin="round" />
        </motion.svg>
      );
    case 3:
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
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ originX: "19px", originY: "9px" }}
          />
        </svg>
      );
    case 4:
      // Chart line draws
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <path d="M4 21h18M4 21V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.5" />
          <motion.path
            d="M6 17l4.5-4.5 3.5 3 7-7.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: active ? 0 : 1 }}
            animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
            transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.45, 0.8, 1] }}
          />
        </svg>
      );
    default:
      // Brush paints
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <motion.path
            d="M4 19c3-4 6.5 2 10-2s6-9 8-10"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            initial={{ pathLength: active ? 0 : 1 }}
            animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
            transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.45, 0.8, 1] }}
          />
        </svg>
      );
  }
}

/* ---------------- 3. How It Works: Horizontal Path (E11) + Traveling Coin + Confetti Burst ---------------- */
const CONFETTI = [
  { x: -24, y: -22, c: "#9333EA" },
  { x: 22, y: -24, c: "#DB2777" },
  { x: -30, y: 4, c: "#F59E0B" },
  { x: 28, y: 2, c: "#38BDF8" },
  { x: 0, y: -30, c: "#10B981" },
  { x: -14, y: -16, c: "#F472B6" },
];

export function PublisherCoinPath({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  const active = !useReducedMotion();
  return (
    <div className="relative">
      {/* Horizontal Track + Traveling Coin */}
      <div className="relative mb-10 hidden px-[12%] lg:block">
        <div className="relative h-1.5 w-full rounded-full bg-[#E9D5FF]">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-[#9333EA] via-[#DB2777] to-[#F59E0B]" />
          {active && (
            <>
              <motion.span
                aria-hidden="true"
                className="absolute top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F59E0B] text-xs font-extrabold text-[#0B1B3F] shadow-[0_0_16px_rgba(245,158,11,0.65)]"
                animate={{
                  left: ["0%", "33%", "66%", "100%", "100%"],
                  scale: [1, 1, 1, 1.15, 0.4],
                  y: ["-50%", "-50%", "-50%", "-50%", "20%"],
                  opacity: [1, 1, 1, 1, 0],
                }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  times: [0, 0.25, 0.55, 0.85, 1],
                  ease: "easeInOut",
                }}
              >
                $
              </motion.span>
              {/* Small confetti burst at Get Paid (right end) */}
              <div className="pointer-events-none absolute right-0 top-1/2" aria-hidden="true">
                {CONFETTI.map((p, i) => (
                  <motion.span
                    key={i}
                    className="absolute h-2 w-2 rounded-full"
                    style={{ backgroundColor: p.c }}
                    animate={{
                      x: [0, 0, p.x],
                      y: [0, 0, p.y],
                      opacity: [0, 0, 1, 0],
                      scale: [0.4, 0.4, 1.1, 0.2],
                    }}
                    transition={{
                      duration: 4.8,
                      repeat: Infinity,
                      times: [0, 0.83, 0.92, 1],
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <TileEntrance
            key={step.number}
            variant="E11"
            index={idx}
            total={steps.length}
            stagger={0.12}
          >
            <div
              className={cn(
                "flex h-full flex-col rounded-3xl border bg-white p-7 shadow-sm transition-shadow hover:shadow-lg",
                idx === steps.length - 1
                  ? "border-[#F59E0B]/50 ring-1 ring-[#F59E0B]/20"
                  : "border-[#F3E8FF]"
              )}
            >
              <span
                className={cn(
                  "mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl font-mono text-sm font-extrabold text-white shadow-md",
                  idx === steps.length - 1
                    ? "bg-gradient-to-br from-[#DB2777] to-[#F59E0B]"
                    : "bg-gradient-to-br from-[#9333EA] to-[#DB2777]"
                )}
              >
                {step.number}
              </span>
              <h3 className="font-heading text-xl font-extrabold text-[#0B1B3F]">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-6 text-[#475569]">{step.description}</p>
            </div>
          </TileEntrance>
        ))}
      </div>
    </div>
  );
}
