"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface PremiumCardProps {
  children: React.ReactNode;
  index?: number;
  tone?: "light" | "dark";
  className?: string;
  radiusClass?: string;
  disableLift?: boolean;
}

/**
 * Single reusable animated card wrapper for the entire site:
 * - On scroll: fade in + rise 30px, 0.6s ease-out, staggered 0.1s per index, once only.
 * - On hover (desktop pointer: fine):
 *   - lifts 8px with soft orange shadow
 *   - draws a thin orange border line smoothly around the card
 *   - soft orange cursor-following glow inside the card
 *   - nested .premium-card-photo zooms to 1.05
 *   - nested .premium-card-arrow slides 6px right
 *   - nested .premium-card-icon scales to 1.1
 *   - returns smoothly in 0.3s
 * - On mobile: keeps scroll reveal + gentle tap press scale, zero horizontal overflow.
 * - Respects prefers-reduced-motion; uses viewport amount: "some" so cards never stay invisible.
 */
export function PremiumCard({
  children,
  index = 0,
  tone = "light",
  className,
  radiusClass = "rounded-[22px]",
  disableLift = false,
}: PremiumCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = React.useState(false);
  const [spot, setSpot] = React.useState({ x: 50, y: 50 });
  const [isPointerFine, setIsPointerFine] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsPointerFine(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const enableHoverFX = !prefersReduced && isPointerFine;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableHoverFX || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const glowColor =
    tone === "dark" ? "rgba(240, 122, 26, 0.22)" : "rgba(240, 122, 26, 0.14)";

  return (
    <motion.div
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.1, 0.6),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={cn(
        "premium-card group relative h-full min-w-0 max-w-full transition-all duration-300 ease-out",
        radiusClass,
        !disableLift &&
          "hover:-translate-y-2 hover:shadow-[0_22px_44px_-14px_rgba(240,122,26,0.28)]",
        className
      )}
    >
      {/* Inner clipped surface */}
      <div className={cn("relative h-full w-full overflow-hidden", radiusClass)}>
        {children}

        {/* Soft orange cursor-following glow inside card */}
        {enableHoverFX && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(260px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 68%)`,
            }}
          />
        )}
      </div>

      {/* Drawing orange border line on hover */}
      {enableHoverFX && (
        <svg
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-20 h-full w-full",
            radiusClass
          )}
        >
          <rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="21"
            ry="21"
            fill="none"
            stroke="#F07A1A"
            strokeWidth="1.5"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={hovered ? 0 : 100}
            className="transition-[stroke-dashoffset,opacity] duration-500 ease-out"
            style={{ opacity: hovered ? 1 : 0 }}
          />
        </svg>
      )}
    </motion.div>
  );
}

/**
 * Counts up an existing numeric string (e.g. "01", "02", "03", "04") once when entering view.
 * Does not invent any new numbers.
 */
export function CountUpNumber({ value }: { value: string }) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const numericTarget = parseInt(value, 10);
  const isNumeric = !Number.isNaN(numericTarget) && /^\d+$/.test(value.trim());
  const [display, setDisplay] = React.useState(isNumeric && !prefersReduced ? 0 : numericTarget);

  React.useEffect(() => {
    if (!inView || !isNumeric || prefersReduced) {
      if (isNumeric) setDisplay(numericTarget);
      return;
    }
    let current = 0;
    const stepMs = Math.max(40, Math.floor(450 / Math.max(numericTarget, 1)));
    const timer = window.setInterval(() => {
      current += 1;
      setDisplay(Math.min(current, numericTarget));
      if (current >= numericTarget) {
        window.clearInterval(timer);
      }
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [inView, isNumeric, numericTarget, prefersReduced]);

  const text = isNumeric ? String(display).padStart(value.length, "0") : value;

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
