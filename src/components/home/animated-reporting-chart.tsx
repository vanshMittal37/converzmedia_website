"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import type { HomePageContent } from "@/lib/schemas";

export function AnimatedReportingChart({
  mockup,
}: {
  mockup: HomePageContent["reporting"]["mockup"];
}) {
  const prefersReduced = useReducedMotion();
  const channelColors = ["#F07A1A", "#232326", "#F07A1A", "#F7A23B"];

  return (
    <div className="overflow-hidden rounded-3xl border border-white/20 bg-white p-6 shadow-[0_28px_64px_-22px_rgba(14,14,16,0.45)] sm:p-8">
      <div className="flex items-center justify-between border-b border-[#E7DDD1] pb-4">
        <div>
          <p className="font-heading text-base font-extrabold text-[#17171A]">{mockup.title}</p>
          <p className="text-xs text-[#756E66]">{mockup.subtitle}</p>
        </div>
        <div className="theme-icon-chip flex h-10 w-10 items-center justify-center rounded-xl">
          <BarChart3 className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      {/* Labels only — zero fake numbers */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {mockup.metrics.map((metric, idx) => (
          <div key={metric.label} className="rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] p-4">
            <p className="text-xs font-semibold text-[#756E66]">{metric.label}</p>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E7DDD1]">
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left rounded-full"
                style={{
                  width: idx === 0 ? "84%" : idx === 1 ? "72%" : "24%",
                  backgroundColor: channelColors[idx % channelColors.length],
                }}
              />
            </div>
            <p className="mt-2 text-[11px] font-bold text-[#17171A]">{metric.tag}</p>
          </div>
        ))}
      </div>

      {/* Animated SVG Drawing Line Chart (no fake numbers) */}
      <div className="mt-5 rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#17171A]">
            {mockup.chartTitle}
          </span>
          <span className="text-[11px] text-[#756E66]">{mockup.chartCaption}</span>
        </div>

        <svg viewBox="0 0 520 160" fill="none" className="h-auto w-full" aria-label="Animated trend chart illustration">
          <defs>
            <linearGradient id="rc-line-a" x1="0" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F07A1A" />
              <stop offset="50%" stopColor="#232326" />
              <stop offset="100%" stopColor="#F07A1A" />
            </linearGradient>
            <linearGradient id="rc-fill" x1="0" y1="0" x2="0" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F07A1A" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F07A1A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[30, 70, 110, 145].map((y) => (
            <line key={y} x1="0" y1={y} x2="520" y2={y} stroke="#E7DDD1" strokeDasharray="4 4" />
          ))}

          <motion.path
            d="M0 130 C70 118, 120 92, 185 96 C250 100, 300 60, 365 62 C430 64, 470 30, 520 22 L520 155 L0 155 Z"
            fill="url(#rc-fill)"
            initial={prefersReduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, delay: 0.25 }}
          />

          <motion.path
            d="M0 130 C70 118, 120 92, 185 96 C250 100, 300 60, 365 62 C430 64, 470 30, 520 22"
            stroke="url(#rc-line-a)"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.path
            d="M0 140 C80 132, 140 114, 210 112 C280 110, 330 88, 410 82 C460 78, 490 64, 520 56"
            stroke="#F07A1A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 4"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[#E7DDD1] pt-3">
          {mockup.channelLabels.map((label, idx) => (
            <span key={label} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5650]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: channelColors[idx % channelColors.length] }}
                aria-hidden="true"
              />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
