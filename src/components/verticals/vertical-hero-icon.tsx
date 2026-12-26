"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getIcon } from "@/lib/icons";

export function VerticalHeroIcon({
  icon,
  model,
}: {
  icon: string;
  color?: string;
  model: string;
}) {
  const prefersReduced = useReducedMotion();
  const Icon = getIcon(icon);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, scale: 0.78, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex h-44 w-44 flex-col items-center justify-center rounded-[2rem] border border-[#FDE6D0] bg-[#F5ECE1] text-[#F07A1A] shadow-[0_24px_56px_-18px_rgba(240,122,26,0.28)] sm:h-52 sm:w-52"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-[#FDE6D0]/55 blur-2xl"
      />
      <Icon className="relative z-10 h-20 w-20 sm:h-24 sm:w-24" aria-hidden="true" />
      <span className="relative z-10 mt-3 rounded-full bg-[#FDE6D0] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#17171A]">
        {model}
      </span>
    </motion.div>
  );
}
