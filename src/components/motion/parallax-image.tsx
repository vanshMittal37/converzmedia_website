"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = "100vw",
  kenBurns = true,
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  kenBurns?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        initial={!prefersReduced && kenBurns ? { scale: 1.09 } : false}
        animate={!prefersReduced && kenBurns ? { scale: 1.02 } : false}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-[-10%]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover object-center", imageClassName)}
        />
      </motion.div>
    </div>
  );
}
