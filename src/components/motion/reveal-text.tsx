"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function RevealText({
  text,
  highlightPhrase,
  as = "h2",
  className,
  highlightClassName,
  delay = 0,
}: {
  text: string;
  highlightPhrase?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  highlightClassName?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  const segments = React.useMemo(() => {
    if (!highlightPhrase || !text.includes(highlightPhrase)) {
      return text.split(/\s+/).map((word) => ({ word, highlight: false }));
    }
    const [before = "", after = ""] = text.split(highlightPhrase);
    const beforeWords = before.trim() ? before.trim().split(/\s+/).map((w) => ({ word: w, highlight: false })) : [];
    const hiWords = highlightPhrase.trim().split(/\s+/).map((w) => ({ word: w, highlight: true }));
    const afterWords = after.trim() ? after.trim().split(/\s+/).map((w) => ({ word: w, highlight: false })) : [];
    return [...beforeWords, ...hiWords, ...afterWords];
  }, [text, highlightPhrase]);

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {segments.map((seg, i) => (
          <span
            key={`${seg.word}-${i}`}
            className={cn(
              "inline-block mr-[0.26em]",
              seg.highlight && (highlightClassName ?? "theme-gradient-text")
            )}
          >
            {seg.word}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={cn("overflow-visible", className)}>
      {segments.map((seg, i) => (
        <span key={`${seg.word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.26em]">
          <motion.span
            className={cn(
              "inline-block",
              seg.highlight && (highlightClassName ?? "theme-gradient-text")
            )}
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.48,
              delay: delay + i * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {seg.word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
