"use client";

import * as React from "react";
import { motion, useReducedMotion, type TargetAndTransition } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * 14 distinct scroll-triggered entrance styles for card/tile groups.
 * Every entrance degrades cleanly to a subtle opacity fade under prefers-reduced-motion.
 */
export type EntranceVariant =
  | "E1" // slide in from left with blur clearing
  | "E2" // spring scale-up from 0.85
  | "E3" // 3D flip on X axis from below
  | "E4" // clip-path wipe from right
  | "E5" // rise up with slight rotation settling to 0
  | "E6" // diagonal cascade (top-left to bottom-right)
  | "E7" // zoom out from 1.15 while fading in
  | "E8" // drop from above with a small bounce
  | "E9" // border draws itself around the card, then content fades in
  | "E10" // 3D card turn on Y axis
  | "E11" // grow outward from the centre card
  | "E12" // skew-in that straightens
  | "E13" // curtain reveal from bottom
  | "E14"; // blur-to-sharp with scale

export interface TileEntranceProps {
  variant: EntranceVariant;
  index?: number;
  total?: number;
  /** Direction override for E12 (e.g., left vs right panel). */
  direction?: "left" | "right";
  /** Accent color used by E9 border-draw stroke. */
  accentColor?: string;
  stagger?: number;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

function getMotionSpec(
  variant: EntranceVariant,
  direction: "left" | "right"
): {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  duration: number;
  ease?: [number, number, number, number];
  spring?: { type: "spring"; stiffness: number; damping: number; mass?: number };
  wrapperStyle?: React.CSSProperties;
} {
  switch (variant) {
    case "E1":
      return {
        initial: { opacity: 0, x: -36, filter: "blur(8px)" },
        animate: { opacity: 1, x: 0, filter: "blur(0px)" },
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
      };
    case "E2":
      return {
        initial: { opacity: 0, scale: 0.85 },
        animate: { opacity: 1, scale: 1 },
        duration: 0.6,
        spring: { type: "spring", stiffness: 260, damping: 20, mass: 0.9 },
      };
    case "E3":
      return {
        initial: { opacity: 0, rotateX: -65, y: 24, transformPerspective: 900 },
        animate: { opacity: 1, rotateX: 0, y: 0, transformPerspective: 900 },
        duration: 0.72,
        ease: [0.19, 1, 0.22, 1],
        wrapperStyle: { perspective: 1000 },
      };
    case "E4":
      return {
        initial: { opacity: 0.4, clipPath: "inset(0 0 0 100%)" },
        animate: { opacity: 1, clipPath: "inset(0 0 0 0%)" },
        duration: 0.7,
        ease: [0.77, 0, 0.175, 1],
      };
    case "E5":
      return {
        initial: { opacity: 0, y: 34, rotate: -3.5 },
        animate: { opacity: 1, y: 0, rotate: 0 },
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
      };
    case "E6":
      return {
        initial: { opacity: 0, x: -24, y: -24, scale: 0.94 },
        animate: { opacity: 1, x: 0, y: 0, scale: 1 },
        duration: 0.56,
        ease: [0.22, 1, 0.36, 1],
      };
    case "E7":
      return {
        initial: { opacity: 0, scale: 1.15 },
        animate: { opacity: 1, scale: 1 },
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      };
    case "E8":
      return {
        initial: { opacity: 0, y: -28 },
        animate: { opacity: 1, y: 0 },
        duration: 0.55,
        spring: { type: "spring", stiffness: 360, damping: 18, mass: 0.7 },
      };
    case "E9":
      return {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      };
    case "E10":
      return {
        initial: { opacity: 0, rotateY: 55, transformPerspective: 950 },
        animate: { opacity: 1, rotateY: 0, transformPerspective: 950 },
        duration: 0.72,
        ease: [0.19, 1, 0.22, 1],
        wrapperStyle: { perspective: 1000 },
      };
    case "E11":
      return {
        initial: { opacity: 0, scale: 0.72 },
        animate: { opacity: 1, scale: 1 },
        duration: 0.58,
        spring: { type: "spring", stiffness: 280, damping: 22 },
      };
    case "E12":
      return {
        initial: {
          opacity: 0,
          x: direction === "left" ? -42 : 42,
          skewX: direction === "left" ? 8 : -8,
        },
        animate: { opacity: 1, x: 0, skewX: 0 },
        duration: 0.68,
        ease: [0.22, 1, 0.36, 1],
      };
    case "E13":
      return {
        initial: { opacity: 0.35, clipPath: "inset(100% 0 0 0)", y: 16 },
        animate: { opacity: 1, clipPath: "inset(0% 0 0 0)", y: 0 },
        duration: 0.68,
        ease: [0.22, 1, 0.36, 1],
      };
    case "E14":
      return {
        initial: { opacity: 0, scale: 0.92, filter: "blur(10px)" },
        animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
        duration: 0.64,
        ease: [0.22, 1, 0.36, 1],
      };
  }
}

export function TileEntrance({
  variant,
  index = 0,
  total = 1,
  direction = "left",
  accentColor = "#0B63F6",
  stagger = 0.12,
  delay = 0,
  className,
  children,
}: TileEntranceProps) {
  const prefersReduced = useReducedMotion();

  const computedDelay = React.useMemo(() => {
    if (variant === "E11" && total > 1) {
      const center = (total - 1) / 2;
      return delay + Math.abs(index - center) * stagger;
    }
    return delay + index * stagger;
  }, [variant, total, index, stagger, delay]);

  if (prefersReduced) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.35, delay: Math.min(computedDelay, 0.3) }}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === "E9") {
    return (
      <motion.div
        className={cn("relative", className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <motion.rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="22"
            ry="22"
            fill="none"
            stroke={accentColor}
            strokeWidth="2"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: [0, 1, 0.35],
                transition: {
                  pathLength: { duration: 0.65, delay: computedDelay, ease: "easeInOut" },
                  opacity: { duration: 0.85, delay: computedDelay },
                },
              },
            }}
          />
        </svg>
        <motion.div
          className="h-full w-full"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, delay: computedDelay + 0.25, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    );
  }

  const spec = getMotionSpec(variant, direction);
  const transition = spec.spring
    ? { ...spec.spring, delay: computedDelay }
    : { duration: spec.duration, delay: computedDelay, ease: spec.ease };

  return (
    <motion.div
      className={className}
      style={spec.wrapperStyle}
      initial={spec.initial}
      whileInView={spec.animate}
      viewport={{ once: true, amount: "some" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
