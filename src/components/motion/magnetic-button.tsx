"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MagneticButton({
  href,
  children,
  variant = "amber",
  className,
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "amber" | "theme" | "outline-light";
  className?: string;
  onClick?: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setPos({ x, y });
  }

  function reset() {
    setPos({ x: 0, y: 0 });
  }

  const innerClasses = cn(
    "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl px-7 text-sm font-bold transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 sm:text-base",
    variant === "amber" &&
      "btn-amber-gradient-border text-[#0B1B3F] shadow-[0_12px_28px_-8px_rgba(245,158,11,0.55)] hover:shadow-[0_16px_34px_-8px_rgba(245,158,11,0.7)]",
    variant === "theme" &&
      "theme-gradient-bg text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.55)] hover:shadow-[0_16px_34px_-8px_rgba(37,99,235,0.7)]",
    variant === "outline-light" &&
      "border border-white/35 bg-white/10 text-white backdrop-blur-md hover:border-white hover:bg-white/20",
    className
  );

  const shine = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={prefersReduced ? undefined : { x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={innerClasses}>
          {shine}
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={innerClasses}>
          {shine}
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </button>
      )}
    </motion.div>
  );
}
