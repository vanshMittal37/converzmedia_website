"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ReportingTrendCard({
  labels = ["Click", "Form", "Validate", "CRM"],
}: {
  labels?: string[];
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="rounded-2xl border border-[#EFE4D8] bg-white p-5 shadow-[0_14px_34px_-16px_rgba(14,14,16,0.18)]">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#756E66]">
            Lead Acceptance Trend
          </p>
          <p className="mt-0.5 font-heading text-sm font-bold text-[#17171A]">
            Live Account Feed
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE6D0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#17171A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
          Real-Time
        </span>
      </div>

      <div className="mt-4">
        <svg viewBox="0 0 320 112" className="h-28 w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="home-report-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F07A1A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F07A1A" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Subtle horizontal guide lines */}
          <line x1="0" y1="24" x2="320" y2="24" stroke="#EFE4D8" strokeWidth="1" />
          <line x1="0" y1="56" x2="320" y2="56" stroke="#EFE4D8" strokeWidth="1" />
          <line x1="0" y1="88" x2="320" y2="88" stroke="#EFE4D8" strokeWidth="1" />

          {/* Area fill */}
          <motion.path
            d="M8 92 C48 88, 68 72, 108 68 C148 64, 178 44, 218 40 C258 36, 282 18, 312 14 L312 104 L8 104 Z"
            fill="url(#home-report-area)"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, delay: 0.4 }}
          />

          {/* Drawing orange trend line */}
          <motion.path
            d="M8 92 C48 88, 68 72, 108 68 C148 64, 178 44, 218 40 C258 36, 282 18, 312 14"
            stroke="#F07A1A"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.25, ease: "easeInOut" }}
          />

          {/* Data nodes */}
          {[
            { cx: 108, cy: 68 },
            { cx: 218, cy: 40 },
            { cx: 312, cy: 14 },
          ].map((pt, idx) => (
            <motion.circle
              key={pt.cx}
              cx={pt.cx}
              cy={pt.cy}
              r="5"
              fill="#FFFFFF"
              stroke="#F07A1A"
              strokeWidth="2.8"
              initial={prefersReduced ? { scale: 1 } : { scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: 0.45 + idx * 0.3 }}
            />
          ))}
        </svg>

        <div className="mt-2 flex items-center justify-between border-t border-[#EFE4D8] pt-2.5 text-[11px] font-semibold text-[#756E66]">
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
