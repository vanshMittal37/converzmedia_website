"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/* Helper: only animate when in view so off-screen icons pause */
function useMicroActive() {
  const prefersReduced = useReducedMotion();
  return !prefersReduced;
}

/* ---------------- 1. Trust Pills: Self-drawing tick ---------------- */
export function DrawCheckIcon({
  delay = 0,
  className,
}: {
  delay?: number;
  className?: string;
}) {
  const active = useMicroActive();
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={cn("h-4 w-4 shrink-0", className)}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.35" />
      <motion.path
        d="M6 10.2l2.6 2.6L14.2 7.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={active ? { pathLength: 0 } : { pathLength: 1 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay, ease: "easeOut" }}
      />
    </svg>
  );
}

/* ---------------- 2. CPL Lead Form Filling & CPI Phone Bounce ---------------- */
export function CplFormIcon({ className }: { className?: string }) {
  const active = useMicroActive();
  return (
    <svg viewBox="0 0 36 36" fill="none" className={cn("h-9 w-9", className)} aria-hidden="true">
      <rect x="6" y="4" width="24" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
      {[12, 18, 24].map((y, i) => (
        <motion.line
          key={y}
          x1="11"
          y1={y}
          x2="25"
          y2={y}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: active ? 0 : 1 }}
          animate={active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: i * 0.45,
            times: [0, 0.35, 0.8, 1],
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

export function CpiPhoneIcon({ className }: { className?: string }) {
  const active = useMicroActive();
  return (
    <svg viewBox="0 0 36 36" fill="none" className={cn("h-9 w-9", className)} aria-hidden="true">
      <rect x="10" y="3" width="16" height="30" rx="3.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="28.5" r="1.2" fill="currentColor" />
      <motion.g
        animate={active ? { y: [0, 3.2, 0] } : undefined}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M18 10v10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M14 16.5l4 4 4-4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

/* ---------------- 3. Traffic Channel Icons (4 unique) ---------------- */
export function MetaSocialBurstIcon({ className }: { className?: string }) {
  const active = useMicroActive();
  return (
    <div className={cn("relative flex h-14 w-14 items-center justify-center", className)}>
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10 text-white" aria-hidden="true">
        <path
          d="M8 22c0-5 3.5-9 7.5-9 3.6 0 5.5 3.4 8.5 7 3 3.6 4.9 7 8.5 7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="14" cy="20" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.65" />
        <circle cx="26" cy="20" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.65" />
      </svg>
      {active && (
        <>
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1 top-1 text-[11px] text-[#FDA4AF]"
            animate={{ y: [4, -14], opacity: [0, 1, 0], scale: [0.8, 1.15, 0.9] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
          >
            ♥
          </motion.span>
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -left-1 top-3 text-[10px] text-[#F7A23B]"
            animate={{ y: [4, -16], opacity: [0, 1, 0], scale: [0.7, 1.1, 0.85] }}
            transition={{ duration: 2.9, repeat: Infinity, delay: 0.9, ease: "easeOut" }}
          >
            ●
          </motion.span>
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 -top-1 text-[10px] text-[#FDE6D0]"
            animate={{ y: [6, -12], opacity: [0, 1, 0], scale: [0.8, 1.05, 0.8] }}
            transition={{ duration: 3.1, repeat: Infinity, delay: 1.6, ease: "easeOut" }}
          >
            ▲
          </motion.span>
        </>
      )}
    </div>
  );
}

export function PaidSocialMegaphoneIcon({ className }: { className?: string }) {
  const active = useMicroActive();
  return (
    <div className={cn("relative flex h-14 w-14 items-center justify-center", className)}>
      {/* Crosshair draws around icon on parent hover */}
      <svg
        viewBox="0 0 56 56"
        fill="none"
        className="pointer-events-none absolute inset-0 h-14 w-14 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <circle cx="28" cy="28" r="24" stroke="#FDE6D0" strokeWidth="1.5" strokeDasharray="6 4" />
        <path d="M28 0v8M28 48v8M0 28h8M48 28h8" stroke="#FDE6D0" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10 text-white" aria-hidden="true">
        <motion.path
          d="M8 17v6l10 3V14L8 17zm10-3l9-4v20l-9-4V14z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
          animate={active ? { scale: [1, 1.07, 1] } : undefined}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "18px", originY: "20px" }}
        />
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${30 + i * 3} ${15 - i * 2}c${2 + i} 2 ${2 + i} ${8 + i * 4} 0 ${10 + i * 4}`}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={active ? { opacity: [0, 1, 0], x: [0, 2, 4] } : { opacity: 0.6 }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3, ease: "easeOut" }}
          />
        ))}
      </svg>
    </div>
  );
}

export function EmailFlyIcon({ className }: { className?: string }) {
  const active = useMicroActive();
  return (
    <div className={cn("relative flex h-14 w-20 items-center", className)}>
      <svg viewBox="0 0 80 48" fill="none" className="h-12 w-20 text-white" aria-hidden="true">
        {/* Dashed flight path */}
        <motion.path
          d="M4 34C20 12 40 12 58 26"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          strokeOpacity="0.65"
          animate={active ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Envelope body + lid opening on hover */}
        <motion.g
          animate={active ? { x: [0, 10, 0], y: [0, -6, 0] } : undefined}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="8" y="18" width="24" height="16" rx="2.5" stroke="currentColor" strokeWidth="2" fill="rgba(240,122,26,0.2)" />
          <motion.path
            d="M8 19l12 9 12-9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="origin-[20px_19px] transition-transform duration-300 group-hover:[transform:scaleY(-0.85)]"
          />
        </motion.g>
        {/* Sent check pop */}
        <motion.g
          animate={active ? { opacity: [0, 0, 1, 0], scale: [0.6, 0.6, 1.1, 0.9] } : { opacity: 1 }}
          transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.55, 0.78, 1] }}
          style={{ originX: "62px", originY: "24px" }}
        >
          <circle cx="62" cy="24" r="8" fill="#F07A1A" />
          <path d="M58.5 24l2.3 2.3 4.8-4.8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </svg>
    </div>
  );
}

export function NetworkNodesIcon({ className }: { className?: string }) {
  const active = useMicroActive();
  const nodes = [
    { cx: 10, cy: 28 },
    { cx: 24, cy: 10 },
    { cx: 38, cy: 26 },
    { cx: 24, cy: 36 },
  ];
  return (
    <svg viewBox="0 0 48 44" fill="none" className={cn("h-12 w-12 text-white", className)} aria-hidden="true">
      <motion.path
        d="M10 28L24 10L38 26L24 36Z M10 28L38 26 M24 10L24 36"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.65"
        className="transition-all duration-300 group-hover:stroke-opacity-100 group-hover:[stroke:#F7A23B]"
        animate={active ? { pathLength: [0.3, 1, 0.3] } : { pathLength: 1 }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.cx}
          cy={n.cy}
          r="3.8"
          fill="#F7A23B"
          stroke="#ffffff"
          strokeWidth="1.4"
          animate={active ? { scale: [1, 1.35, 1] } : undefined}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/* ---------------- 4. Eight Vertical Micro-Icons ---------------- */
export function VerticalMicroIcon({ slug, className }: { slug: string; className?: string }) {
  const active = useMicroActive();
  const cls = cn("h-6 w-6", className);

  switch (slug) {
    case "auto-insurance":
      return (
        <motion.svg
          viewBox="0 0 28 24"
          fill="none"
          className={cls}
          animate={active ? { x: [-2, 2, -2] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <path d="M3 15l2.5-6h13L21 15h3v4h-2m-18 0H2v-4h1z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="8" cy="18.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="19" cy="18.5" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        </motion.svg>
      );
    case "home-insurance":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <motion.path
            d="M3 12L13 4l10 8"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={active ? { y: [-2.5, 0, -2.5] } : undefined}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d="M6 12v10h14V12M10 22v-6h6v6" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      );
    case "education":
      return (
        <motion.svg
          viewBox="0 0 26 26"
          fill="none"
          className={cls}
          animate={active ? { y: [0, -3.5, 0], rotate: [0, -6, 6, 0] } : undefined}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <path d="M2 10l11-5 11 5-11 5-11-5z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M6 12.5v5c0 2 3.2 3.5 7 3.5s7-1.5 7-3.5v-5M22 10.5v6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </motion.svg>
      );
    case "loans":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          {[19, 14, 9].map((y, i) => (
            <motion.ellipse
              key={y}
              cx="13"
              cy={y}
              rx="8"
              ry="3"
              stroke="currentColor"
              strokeWidth="1.9"
              initial={{ opacity: active ? 0 : 1 }}
              animate={active ? { opacity: [0.3, 1, 1, 0.3], y: [3, 0, 0, 3] } : { opacity: 1 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </svg>
      );
    case "debt-relief":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <motion.path
            d="M10 13l-2.5 2.5a3.5 3.5 0 01-5-5L5 8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            animate={active ? { x: [0, -1.5, 0] } : undefined}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M16 13l2.5-2.5a3.5 3.5 0 015 5L21 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            animate={active ? { x: [0, 1.5, 0] } : undefined}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M13 6v3M13 17v3"
            stroke="#F7A23B"
            strokeWidth="2"
            strokeLinecap="round"
            animate={active ? { opacity: [0, 1, 0] } : { opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      );
    case "sweepstakes":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <rect x="4" y="12" width="18" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.9" />
          <motion.g
            animate={active ? { y: [0, -3, 0], rotate: [0, -5, 0] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "4px", originY: "11px" }}
          >
            <rect x="3" y="8" width="20" height="4" rx="1" stroke="currentColor" strokeWidth="1.9" />
            <path d="M13 8V4c-2-2-4 0-3 2s3 2 3 2zm0 0c2-2 4 0 3 2s-3 2-3 2" stroke="currentColor" strokeWidth="1.7" />
          </motion.g>
        </svg>
      );
    case "gaming":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <path d="M6 10h14a4 4 0 014 4v2a4 4 0 01-7 2.6L15 16h-4l-2 2.6A4 4 0 012 16v-2a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M8 12.5v3M6.5 14h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <motion.circle
            cx="17.5"
            cy="13"
            r="1.2"
            fill="#F7A23B"
            animate={active ? { opacity: [0.3, 1, 0.3] } : { opacity: 1 }}
            transition={{ duration: 1.1, repeat: Infinity }}
          />
          <motion.circle
            cx="19.5"
            cy="15"
            r="1.2"
            fill="#F7A23B"
            animate={active ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
            transition={{ duration: 1.1, repeat: Infinity }}
          />
        </svg>
      );
    case "app-installs":
    default:
      return (
        <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
          <rect x="7" y="2.5" width="12" height="21" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
          <motion.g
            animate={active ? { y: [-1.2, 2.2, -1.2] } : undefined}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M13 8v6.5M10.5 12l2.5 2.5 2.5-2.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </svg>
      );
  }
}

/* ---------------- 5. Process Micro-Icons (4) ---------------- */
export function ProcessMicroIcon({ index, className }: { index: number; className?: string }) {
  const active = useMicroActive();
  const cls = cn("h-6 w-6", className);

  if (index === 0) {
    // Magnifier scans
    return (
      <motion.svg
        viewBox="0 0 26 26"
        fill="none"
        className={cls}
        animate={active ? { x: [-2, 2, -2], y: [-1, 1.5, -1] } : undefined}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
        <path d="M16 16l5.5 5.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </motion.svg>
    );
  }
  if (index === 1) {
    // Rocket launches
    return (
      <motion.svg
        viewBox="0 0 26 26"
        fill="none"
        className={cls}
        animate={active ? { y: [1.5, -2.5, 1.5], x: [-0.8, 1.2, -0.8] } : undefined}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <path d="M13 3c4 3 5 8 5 12l-5 3-5-3c0-4 1-9 5-12z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <circle cx="13" cy="10.5" r="1.5" fill="currentColor" />
        <path d="M11 20l2 3 2-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </motion.svg>
    );
  }
  if (index === 2) {
    // Sliders adjust
    return (
      <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
        {[8, 13, 18].map((y, i) => (
          <g key={y}>
            <line x1="4" y1={y} x2="22" y2={y} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.45" />
            <motion.circle
              cx={13}
              cy={y}
              r="2.4"
              fill="currentColor"
              animate={active ? { cx: [8, 18, 10 + i * 2, 8] } : undefined}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
            />
          </g>
        ))}
      </svg>
    );
  }
  // Chart bars grow
  return (
    <svg viewBox="0 0 26 26" fill="none" className={cls} aria-hidden="true">
      {[
        { x: 5, h: 8 },
        { x: 11.5, h: 13 },
        { x: 18, h: 18 },
      ].map((b, i) => (
        <motion.rect
          key={b.x}
          x={b.x}
          y={22 - b.h}
          width="3.6"
          height={b.h}
          rx="1.2"
          fill="currentColor"
          animate={active ? { scaleY: [0.4, 1, 0.7, 1], opacity: [0.6, 1, 0.85, 1] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.25 }}
          style={{ originY: "22px" }}
        />
      ))}
    </svg>
  );
}

/* ---------------- 6. Reporting Micro-Icons (3) ---------------- */
export function ReportingMicroIcon({ index, className }: { index: number; className?: string }) {
  const active = useMicroActive();
  const cls = cn("h-5 w-5", className);

  if (index === 0) {
    // Signal waves pulse
    return (
      <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        {[5.5, 9].map((r, i) => (
          <motion.circle
            key={r}
            cx="12"
            cy="12"
            r={r}
            stroke="currentColor"
            strokeWidth="1.7"
            animate={active ? { opacity: [0.2, 1, 0.2], scale: [0.9, 1.08, 0.9] } : { opacity: 0.7 }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.35 }}
          />
        ))}
      </svg>
    );
  }
  if (index === 1) {
    // Calendar page flips
    return (
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        className={cls}
        animate={active ? { rotateX: [0, 30, 0] } : undefined}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <rect x="4" y="5" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
        <path d="M4 10h16M8 3v3M16 3v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <rect x="8" y="13" width="3" height="3" rx="0.5" fill="currentColor" />
      </motion.svg>
    );
  }
  // Headset person nods
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      className={cls}
      animate={active ? { y: [0, 1.5, 0], rotate: [0, -4, 4, 0] } : undefined}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <path d="M5 13a7 7 0 0114 0v4a2 2 0 01-2 2h-1.5v-5H19" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.8" />
    </motion.svg>
  );
}
