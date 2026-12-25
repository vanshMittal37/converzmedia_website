"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function TiltCard({
  children,
  className,
  glowColor,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current || window.innerWidth < 768) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  }

  function onLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={
        prefersReduced
          ? undefined
          : {
              rotateX: tilt.rx,
              rotateY: tilt.ry,
              y: tilt.active ? -4 : 0,
            }
      }
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.5 }}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
      className={cn("relative overflow-hidden", className)}
    >
      {tilt.active && !prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-70 transition-opacity duration-200"
          style={{
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, ${
              glowColor ?? "color-mix(in srgb, var(--theme-to, #0B63F6) 22%, transparent)"
            }, transparent 65%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
