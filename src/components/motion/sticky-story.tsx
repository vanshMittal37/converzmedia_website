"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DrawLine } from "@/components/motion/draw-line";
import { cn } from "@/lib/utils";

export interface StickyStoryStep {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export function StickyStory({
  steps,
  className,
}: {
  steps: StickyStoryStep[];
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const stepRefs = React.useRef<Array<HTMLDivElement | null>>([]);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-index"));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    for (const el of stepRefs.current) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [steps.length]);

  const active = steps[activeIndex] ?? steps[0];

  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-14", className)}>
      {/* Left: Scrollable steps with DrawLine */}
      <div className="relative pl-10 lg:col-span-6">
        <div className="absolute bottom-6 left-3 top-6 w-2" aria-hidden="true">
          <DrawLine className="h-full w-full" />
        </div>

        <div className="space-y-8 lg:space-y-16">
          {steps.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={step.number}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                data-step-index={idx}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "cursor-pointer rounded-3xl border p-7 transition-all duration-300",
                  isActive
                    ? "theme-soft-bg shadow-[0_18px_40px_-20px_rgba(240,122,26,0.28)]"
                    : "border-[#E7DDD1] bg-white opacity-75 hover:opacity-100"
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-xl font-heading text-sm font-extrabold text-white transition-transform duration-300",
                    isActive ? "theme-gradient-bg scale-105 shadow-md" : "bg-[#9A9289]"
                  )}
                >
                  {step.number}
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#17171A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5B5650] sm:text-base">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Pinned cross-fading visual */}
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-28 overflow-hidden rounded-3xl border border-[#E7DDD1] bg-[#17171A] shadow-[0_24px_56px_-22px_rgba(14,14,16,0.28)]">
          <div className="relative h-[460px] w-full">
            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={active.number}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(14,14,16,0.12) 0%, rgba(14,14,16,0.8) 100%)",
                    }}
                  />
                  <div className="absolute bottom-7 left-7 right-7">
                    <span className="theme-gradient-bg inline-flex rounded-full px-3 py-1 text-xs font-bold text-white">
                      Step {active.number}
                    </span>
                    <p className="mt-3 font-heading text-2xl font-extrabold text-white">
                      {active.title}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
