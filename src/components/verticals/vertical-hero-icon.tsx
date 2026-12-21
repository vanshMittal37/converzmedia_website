"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getIcon } from "@/lib/icons";
import { hexToRgba } from "@/lib/utils";

export function VerticalHeroIcon({
  icon,
  color,
  model,
}: {
  icon: string;
  color: string;
  model: string;
}) {
  const prefersReduced = useReducedMotion();
  const Icon = getIcon(icon);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, scale: 0.72, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex h-44 w-44 flex-col items-center justify-center rounded-[2.25rem] border border-white/30 bg-white/14 text-white shadow-[0_28px_64px_-16px_rgba(11,27,63,0.45)] backdrop-blur-xl sm:h-52 sm:w-52"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.75rem] blur-2xl"
        style={{ backgroundColor: hexToRgba(color, 0.45) }}
      />
      <Icon className="relative z-10 h-20 w-20 sm:h-24 sm:w-24" aria-hidden="true" />
      <span className="relative z-10 mt-3 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0B1B3F]">
        {model}
      </span>
    </motion.div>
  );
}
