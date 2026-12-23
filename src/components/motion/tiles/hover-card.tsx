"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * 10 distinct desktop hover behaviors for tiles/cards.
 * On mobile / touch devices, falls back gracefully to a subtle tap highlight.
 */
export type HoverVariant =
  | "H1" // 3D tilt toward cursor
  | "H2" // spotlight glow following cursor
  | "H3" // rotating gradient border
  | "H4" // lift with coloured shadow
  | "H5" // background image zoom + overlay colour shift (via group class)
  | "H6" // card flips to show a back side with one extra line of text
  | "H7" // icon bounce/morph
  | "H8" // light shine sweep across card
  | "H9" // card expands and neighbours shrink (controlled by parent row)
  | "H10"; // magnetic pull toward cursor

export interface TileHoverCardProps {
  hover?: HoverVariant | HoverVariant[];
  accentColor?: string;
  backContent?: React.ReactNode;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function TileHoverCard({
  hover = "H4",
  accentColor = "#1D5BFF",
  backContent,
  className,
  innerClassName,
  children,
  onMouseEnter,
  onMouseLeave,
}: TileHoverCardProps) {
  const prefersReduced = useReducedMotion();
  const variants = Array.isArray(hover) ? hover : [hover];
  const has = (v: HoverVariant) => variants.includes(v);

  const ref = React.useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = React.useState(false);
  const [spot, setSpot] = React.useState({ x: 50, y: 50, active: false });
  const [isPointerFine, setIsPointerFine] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsPointerFine(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const rawRX = useMotionValue(0);
  const rawRY = useMotionValue(0);
  const rawMX = useMotionValue(0);
  const rawMY = useMotionValue(0);

  const rotateX = useSpring(rawRX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rawRY, { stiffness: 220, damping: 20 });
  const magX = useSpring(rawMX, { stiffness: 240, damping: 18 });
  const magY = useSpring(rawMY, { stiffness: 240, damping: 18 });

  const enableDesktopFX = !prefersReduced && isPointerFine;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableDesktopFX || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (has("H1")) {
      rawRX.set((0.5 - py) * 9);
      rawRY.set((px - 0.5) * 9);
    }
    if (has("H10")) {
      rawMX.set((px - 0.5) * 14);
      rawMY.set((py - 0.5) * 14);
    }
    if (has("H2")) {
      setSpot({ x: px * 100, y: py * 100, active: true });
    }
  };

  const handleLeave = () => {
    setHovered(false);
    rawRX.set(0);
    rawRY.set(0);
    rawMX.set(0);
    rawMY.set(0);
    setSpot((s) => ({ ...s, active: false }));
    onMouseLeave?.();
  };

  const handleEnter = () => {
    setHovered(true);
    onMouseEnter?.();
  };

  // H6 3D flip card
  if (has("H6") && backContent) {
    return (
      <div
        ref={ref}
        className={cn("group relative [perspective:1100px]", className)}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <div
          className={cn(
            "relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]",
            enableDesktopFX && hovered ? "[transform:rotateY(180deg)]" : ""
          )}
        >
          <div className={cn("h-full w-full [backface-visibility:hidden]", innerClassName)}>
            {children}
          </div>
          <div
            className="absolute inset-0 flex items-center justify-center rounded-3xl p-6 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)]"
            style={{
              background: `linear-gradient(135deg, #0B1B3F 0%, ${accentColor} 100%)`,
            }}
          >
            {backContent}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        rotateX: enableDesktopFX && has("H1") ? rotateX : 0,
        rotateY: enableDesktopFX && has("H1") ? rotateY : 0,
        x: enableDesktopFX && has("H10") ? magX : 0,
        y: enableDesktopFX && has("H10") ? magY : 0,
        transformPerspective: has("H1") ? 950 : undefined,
        boxShadow:
          hovered && has("H4") && enableDesktopFX
            ? `0 22px 44px -16px ${accentColor}59, 0 0 0 1px ${accentColor}40`
            : undefined,
      }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "tile-hover-root group relative transition-transform duration-300 active:brightness-[0.98]",
        has("H4") && "hover:-translate-y-1.5",
        has("H3") && "tile-rotating-border p-[2px]",
        has("H5") && "tile-h5-zoom",
        has("H7") && "tile-h7-icon",
        has("H8") && "tile-h8-shine",
        className
      )}
    >
      {/* H3 Rotating gradient border background */}
      {has("H3") && (
        <span
          aria-hidden="true"
          className="tile-rotating-border-bg pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            background: `conic-gradient(from var(--tile-angle, 0deg), ${accentColor}, #38BDF8, #7C3AED, ${accentColor})`,
          }}
        />
      )}

      <div className={cn("relative h-full w-full overflow-hidden rounded-[inherit]", innerClassName)}>
        {children}

        {/* H2 Cursor spotlight glow */}
        {has("H2") && enableDesktopFX && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${accentColor}38, transparent 65%)`,
            }}
          />
        )}

        {/* H8 Shine sweep overlay */}
        {has("H8") && !prefersReduced && (
          <span
            aria-hidden="true"
            className="tile-shine-bar pointer-events-none absolute inset-y-0 -left-full z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        )}
      </div>
    </motion.div>
  );
}
