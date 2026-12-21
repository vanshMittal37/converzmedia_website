"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getIcon } from "@/lib/icons";
import type { VerticalContent } from "@/lib/schemas";
import { cn, hexToRgba } from "@/lib/utils";

const CATEGORIES = ["All", "Insurance", "Finance", "Consumer", "Apps"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const VERTICAL_MEDIA: Record<string, string> = {
  "auto-insurance": "/media/hero-home.jpg",
  "home-insurance": "/media/hero-about.jpg",
  education: "/media/team-collab.jpg",
  loans: "/media/hero-services.jpg",
  "debt-relief": "/media/hero-quality.jpg",
  sweepstakes: "/media/hero-contact.jpg",
  gaming: "/media/hero-publishers.jpg",
  "app-installs": "/media/hero-advertisers.jpg",
};

export function VerticalsFilterGrid({
  verticals,
  exploreLabel,
}: {
  verticals: VerticalContent[];
  exploreLabel: string;
}) {
  const [active, setActive] = React.useState<CategoryFilter>("All");

  const filtered =
    active === "All" ? verticals : verticals.filter((v) => v.category === active);

  return (
    <div>
      {/* Animated Filter Chips */}
      <div
        role="tablist"
        aria-label="Filter verticals by category"
        className="mb-10 flex flex-wrap items-center gap-2.5"
      >
        {CATEGORIES.map((category) => {
          const isSelected = active === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(category)}
              className={cn(
                "relative rounded-full border px-5 py-2 text-sm font-bold transition-colors",
                isSelected
                  ? "border-transparent text-white"
                  : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="vertical-filter-pill"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="theme-gradient-bg absolute inset-0 rounded-full"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Masonry / Bento Grid with Layout Animation */}
      <motion.div layout className="grid gap-6 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filtered.map((vertical, idx) => {
            const Icon = getIcon(vertical.icon);
            const img = VERTICAL_MEDIA[vertical.slug] ?? "/media/hero-home.jpg";
            const bentoSpan =
              active !== "All"
                ? "md:col-span-6 min-h-[340px]"
                : idx === 0 || idx === 3 || idx === 4 || idx === 7
                  ? "md:col-span-7 min-h-[360px]"
                  : "md:col-span-5 min-h-[360px]";

            return (
              <motion.div
                key={vertical.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={bentoSpan}
              >
                <Link
                  href={`/verticals/${vertical.slug}`}
                  className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-7 shadow-xl transition-transform duration-300 hover:-translate-y-1.5 sm:p-8"
                >
                  <Image
                    src={img}
                    alt={vertical.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(165deg, ${hexToRgba(vertical.color, 0.42)} 0%, ${hexToRgba(vertical.color, 0.86)} 58%, rgba(11,27,63,0.95) 100%)`,
                    }}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <span className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white backdrop-blur-md">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="flex flex-wrap justify-end gap-2">
                      <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                        {vertical.category}
                      </span>
                      <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0B1B3F]">
                        {vertical.model}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 mt-10">
                    <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                      {vertical.name}
                    </h2>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-slate-100">
                      {vertical.cardSummary}
                    </p>

                    {/* Lead types revealed smoothly on hover (always visible on touch/mobile) */}
                    <div className="mt-4 flex flex-wrap gap-1.5 opacity-95 transition-all duration-300 md:translate-y-2 md:opacity-80 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                      {vertical.leadTypes.slice(0, 3).map((lt) => (
                        <span
                          key={lt}
                          className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
                        >
                          {lt}
                        </span>
                      ))}
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-white transition-transform duration-200 group-hover:translate-x-1">
                      {exploreLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
