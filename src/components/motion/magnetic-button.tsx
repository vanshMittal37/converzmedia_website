"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Consistent MagneticButton mapped to the single navy/teal button system:
 * - Primary ("amber" / "theme" legacy props): solid teal #0A7E82 with crisp white text (WCAG AA)
 * - Secondary ("outline-light"): white outline on dark navy surfaces
 */
export function MagneticButton({
  href,
  children,
  variant = "theme",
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
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    setPos({ x, y });
  }

  function reset() {
    setPos({ x: 0, y: 0 });
  }

  const innerClasses = cn(
    "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl px-7 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A9] focus-visible:ring-offset-2 sm:text-base",
    variant === "outline-light"
      ? "border border-white/60 bg-transparent text-white hover:border-white hover:bg-white/10"
      : "bg-[#0A7E82] text-white shadow-sm hover:bg-[#08696D]",
    className
  );

  const shine = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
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
