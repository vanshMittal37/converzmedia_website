"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getIcon } from "@/lib/icons";
import type { VerticalContent } from "@/lib/schemas";
import { cn, hexToRgba } from "@/lib/utils";

const CATEGORIES = ["All", "Insurance", "Finance", "Consumer", "Apps"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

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
      {/* Filter Row */}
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
                "rounded-full border px-5 py-2 text-sm font-semibold transition-all",
                isSelected
                  ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm"
                  : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Large Color-Coded Vertical Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((vertical) => {
          const Icon = getIcon(vertical.icon);
          return (
            <Link
              key={vertical.slug}
              href={`/verticals/${vertical.slug}`}
              className="gradient-border-card group flex h-full flex-col rounded-3xl p-7 shadow-[0_8px_28px_-14px_rgba(11,27,63,0.1)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_-16px_rgba(37,99,235,0.16)] sm:p-8"
              style={{ borderTop: `4px solid ${vertical.color}` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105"
                  style={{
                    backgroundColor: hexToRgba(vertical.color, 0.14),
                    color: vertical.color,
                  }}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <span className="rounded-full bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#64748B] border border-[#E2E8F0]">
                    {vertical.category}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: hexToRgba(vertical.color, 0.12),
                      color: vertical.color,
                    }}
                  >
                    {vertical.model}
                  </span>
                </div>
              </div>

              <h2 className="mt-6 font-heading text-2xl font-extrabold text-[#0B1B3F] transition-colors group-hover:text-[#2563EB]">
                {vertical.name}
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-[#475569] sm:text-base">
                {vertical.cardSummary}
              </p>

              <div className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                {vertical.leadTypes.slice(0, 3).map((leadType) => (
                  <span
                    key={leadType}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: hexToRgba(vertical.color, 0.08),
                      color: "#0B1B3F",
                    }}
                  >
                    {leadType}
                  </span>
                ))}
              </div>

              <div
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold transition-transform duration-200 group-hover:translate-x-0.5"
                style={{ color: vertical.color }}
              >
                {exploreLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
