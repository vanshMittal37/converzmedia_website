"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function FooterWordmark({ text }: { text: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end 88%"],
  });
  const clipWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative mt-10 select-none overflow-hidden py-2 text-center" aria-hidden="true">
      {/* Outlined base wordmark */}
      <p
        className="font-heading text-[clamp(3rem,11.5vw,9.5rem)] font-extrabold leading-none tracking-tight text-transparent"
        style={{
          WebkitTextStroke: "1.5px rgba(148, 163, 184, 0.28)",
        }}
      >
        {text}
      </p>
      {/* Animated gradient fill revealed on scroll */}
      <motion.div
        style={prefersReduced ? { width: "100%" } : { width: clipWidth }}
        className="pointer-events-none absolute inset-0 overflow-hidden py-2"
      >
        <p className="theme-gradient-text font-heading text-[clamp(3rem,11.5vw,9.5rem)] font-extrabold leading-none tracking-tight">
          {text}
        </p>
      </motion.div>
    </div>
  );
}
