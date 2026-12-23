"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export function DrawLine({
  className,
}: {
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
  });

  return (
    <div ref={ref} className={cn("relative", className)}>
      <svg
        viewBox="0 0 8 400"
        preserveAspectRatio="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dl-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--theme-from, #0A7E82)" />
            <stop offset="50%" stopColor="var(--theme-via, #1B3A63)" />
            <stop offset="100%" stopColor="var(--theme-to, #06B6D4)" />
          </linearGradient>
        </defs>
        <path
          d="M4 0 V400"
          stroke="#CBD5E1"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <motion.path
          d="M4 0 V400"
          stroke="url(#dl-grad)"
          strokeWidth="4"
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : undefined}
          style={prefersReduced ? undefined : { pathLength }}
        />
      </svg>
    </div>
  );
}
