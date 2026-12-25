"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function AnimatedQualityChecklist({
  items,
}: {
  items: Array<{ label: string; detail: string }>;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <ul className="space-y-4">
      {items.map((item, idx) => (
        <motion.li
          key={item.label}
          initial={prefersReduced ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-md"
        >
          <motion.span
            initial={prefersReduced ? false : { scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35, delay: idx * 0.08 + 0.15 }}
            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B63F6]/25 text-[#0B63F6]"
          >
            <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
          </motion.span>
          <div>
            <p className="font-heading text-sm font-bold text-white">{item.label}</p>
            <p className="mt-0.5 text-xs leading-5 text-slate-300 sm:text-sm">{item.detail}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
