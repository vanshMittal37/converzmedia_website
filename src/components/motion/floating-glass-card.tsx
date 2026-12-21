"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingGlassCard({
  label,
  sublabel,
  icon = "check",
  delay = 0,
  className,
}: {
  label: string;
  sublabel?: string;
  icon?: "check" | "shield" | "zap";
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  const Icon = icon === "shield" ? ShieldCheck : icon === "zap" ? Zap : CheckCircle2;

  return (
    <motion.div
      animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
      transition={{
        duration: 4.6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-white/30 bg-white/15 px-4 py-3 text-white shadow-[0_18px_40px_-14px_rgba(11,27,63,0.45)] backdrop-blur-md",
        className
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20 text-[#5EEAD4]">
        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="whitespace-nowrap font-heading text-xs font-extrabold text-white sm:text-sm">
          {label}
        </p>
        {sublabel && <p className="whitespace-nowrap text-[11px] text-slate-200">{sublabel}</p>}
      </div>
    </motion.div>
  );
}
