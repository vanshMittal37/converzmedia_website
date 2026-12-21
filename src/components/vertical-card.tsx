import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverLift } from "@/components/motion";
import { getIcon } from "@/lib/icons";
import type { VerticalContent } from "@/lib/schemas";
import { hexToRgba } from "@/lib/utils";

export function VerticalCard({
  vertical,
  exploreLabel,
}: {
  vertical: VerticalContent;
  exploreLabel: string;
}) {
  const Icon = getIcon(vertical.icon);

  return (
    <HoverLift className="h-full">
      <Link
        href={`/verticals/${vertical.slug}`}
        className="gradient-border-card group flex h-full flex-col rounded-2xl p-6 shadow-[0_1px_2px_rgba(11,27,63,0.04),0_8px_24px_-12px_rgba(11,27,63,0.08)] transition-shadow duration-200 hover:shadow-[0_4px_12px_rgba(11,27,63,0.06),0_20px_36px_-14px_rgba(37,99,235,0.14)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
            style={{
              backgroundColor: hexToRgba(vertical.color, 0.12),
              color: vertical.color,
            }}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <span
            className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor: hexToRgba(vertical.color, 0.1),
              color: vertical.color,
            }}
          >
            {vertical.model}
          </span>
        </div>

        <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1B3F] transition-colors group-hover:text-[#2563EB]">
          {vertical.name}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-6 text-[#475569]">
          {vertical.cardSummary}
        </p>

        <div
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-transform duration-200 group-hover:translate-x-0.5"
          style={{ color: vertical.color }}
        >
          {exploreLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </Link>
    </HoverLift>
  );
}
