"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { TileEntrance } from "./entrances";
import { DrawCheckIcon, ProcessMicroIcon } from "./micro-icons";
import { cn } from "@/lib/utils";

/* ---------------- 1. Trust Bar (white rounded bar, blue check icons, thin dividers; 2x2 on mobile) ---------------- */
export function TrustPillsStrip({ items }: { items: { label: string }[] }) {
  return (
    <div className="relative bg-transparent px-4 pb-8 pt-2 sm:px-6 sm:pb-10 lg:px-8">
      <div className="mx-auto max-w-[980px]">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E7DDD1] bg-white shadow-[0_12px_32px_-16px_rgba(14,14,16,0.14)] md:grid-cols-4 md:rounded-full">
          {items.map((item, idx) => (
            <TileEntrance
              key={item.label}
              variant="E8"
              index={idx}
              stagger={0.08}
              className={cn(
                "flex items-center justify-center border-[#E7DDD1] px-4 py-3.5 sm:px-5 sm:py-4",
                // Mobile 2x2 dividers
                idx < 2 && "border-b md:border-b-0",
                idx % 2 === 0 && "border-r",
                // Desktop horizontal dividers
                idx < items.length - 1 ? "md:border-r" : "md:border-r-0"
              )}
            >
              <span className="inline-flex items-center justify-center gap-2.5 text-center text-xs font-semibold text-[#17171A] sm:text-[13px] md:whitespace-nowrap">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                  <svg viewBox="0 0 14 14" fill="none" className="h-3 w-3" aria-hidden="true">
                    <path
                      d="M3 7.2L5.7 9.9L11 4.4"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>{item.label}</span>
              </span>
            </TileEntrance>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. Blue Cursor Ripple (for Meta tile) ---------------- */
export function BlueCursorRipple({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState({ x: 50, y: 50, active: false });

  return (
    <div
      ref={ref}
      className={cn("relative h-full w-full overflow-hidden", className)}
      onMouseMove={(e) => {
        if (prefersReduced || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setPos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
    >
      {children}
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: pos.active ? 1 : 0,
            background: `radial-gradient(220px circle at ${pos.x}% ${pos.y}%, rgba(247,162,59,0.18), rgba(240,122,26,0.06) 45%, transparent 72%)`,
          }}
        />
      )}
    </div>
  );
}

/* ---------------- 3. Counter Roll (for Process step numbers) ---------------- */
export function CounterRoll({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const numericTarget = parseInt(value, 10);
  const isNumeric = !Number.isNaN(numericTarget);
  const [display, setDisplay] = React.useState(isNumeric && !prefersReduced ? 0 : numericTarget);

  React.useEffect(() => {
    if (!inView || !isNumeric || prefersReduced) {
      if (isNumeric) setDisplay(numericTarget);
      return;
    }
    const timer = window.setTimeout(() => {
      let current = 0;
      const step = () => {
        current += 1;
        setDisplay(Math.min(current, numericTarget));
        if (current < numericTarget) {
          window.setTimeout(step, 90);
        }
      };
      step();
    }, delay * 1000);
    return () => window.clearTimeout(timer);
  }, [inView, isNumeric, numericTarget, delay, prefersReduced]);

  const formatted = isNumeric ? String(display).padStart(value.length, "0") : value;

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {formatted}
    </span>
  );
}

/* ---------------- 4. Process Timeline (E13 + drawing line + rolling counters + micro-icons) ---------------- */
export function ProcessTimeline({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  const prefersReduced = useReducedMotion();
  return (
    <div className="relative">
      {/* Connecting SVG Line on desktop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 8"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-[10%] right-[10%] top-[44px] hidden h-2 w-[80%] lg:block"
      >
        <line x1="0" y1="4" x2="1000" y2="4" stroke="#D8CCC0" strokeWidth="3" strokeDasharray="6 6" />
        <motion.line
          x1="0"
          y1="4"
          x2="1000"
          y2="4"
          stroke="url(#process-line-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="process-line-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#F07A1A" />
            <stop offset="50%" stopColor="#232326" />
            <stop offset="100%" stopColor="#F07A1A" />
          </linearGradient>
        </defs>
      </svg>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <TileEntrance key={step.number} variant="E13" index={idx} stagger={0.14}>
            <div className="relative flex h-full flex-col rounded-3xl border border-[#E7DDD1] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(240,122,26,0.28)]">
              <div className="mb-5 flex items-center justify-between">
                <span className="theme-icon-chip flex h-12 w-12 items-center justify-center rounded-2xl">
                  <ProcessMicroIcon index={idx} />
                </span>
                <span className="text-2xl font-extrabold text-[#F07A1A]">
                  <CounterRoll value={step.number} delay={idx * 0.14} />
                </span>
              </div>
              <h3 className="font-heading text-xl font-extrabold text-[#17171A]">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-6 text-[#5B5650]">{step.description}</p>
            </div>
          </TileEntrance>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 5. Animated Quality Checklist (self-drawing checkbox ✓ on scroll) ---------------- */
export function AnimatedChecklistDraw({
  items,
}: {
  items: { label: string; detail: string }[];
}) {
  const prefersReduced = useReducedMotion();
  return (
    <ul className="space-y-3.5">
      {items.map((item, idx) => (
        <motion.li
          key={item.label}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm"
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#F07A1A]/60 bg-[#F07A1A]/20 text-[#F07A1A]">
            <svg viewBox="0 0 18 18" fill="none" className="h-4 w-4" aria-hidden="true">
              <motion.path
                d="M4 9.5l3.2 3.2L14 5.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.14 + 0.18, ease: "easeOut" }}
              />
            </svg>
          </span>
          <div>
            <p className="font-heading text-sm font-bold text-white">{item.label}</p>
            <p className="mt-0.5 text-xs leading-5 text-slate-300">{item.detail}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

/* ---------------- 6. Validation Scanner (moving light bar over validation gate panel) ---------------- */
export function ValidationScanner({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <div className={cn("relative overflow-hidden rounded-3xl", className)}>
      {children}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="validation-scan-bar pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-transparent via-[#F7A23B]/22 to-transparent"
        />
      )}
    </div>
  );
}

/* ---------------- 7. Partner Expand Row (H9: card expands, neighbour shrinks) ---------------- */
export function PartnerExpandRow({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  const [active, setActive] = React.useState<"left" | "right" | null>(null);
  return (
    <div className="flex flex-col gap-5 lg:flex-row">
      <div
        onMouseEnter={() => setActive("left")}
        onMouseLeave={() => setActive(null)}
        className={cn(
          "min-w-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          active === "left"
            ? "lg:flex-[1.35]"
            : active === "right"
              ? "lg:flex-[0.82] lg:opacity-92"
              : "lg:flex-1"
        )}
      >
        {left}
      </div>
      <div
        onMouseEnter={() => setActive("right")}
        onMouseLeave={() => setActive(null)}
        className={cn(
          "min-w-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          active === "right"
            ? "lg:flex-[1.35]"
            : active === "left"
              ? "lg:flex-[0.82] lg:opacity-92"
              : "lg:flex-1"
        )}
      >
        {right}
      </div>
    </div>
  );
}
