import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverLift } from "@/components/motion";
import { getIcon } from "@/lib/icons";
import type { VerticalContent } from "@/lib/schemas";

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
        className="group flex h-full flex-col rounded-2xl border border-[#E7DDD1] bg-white p-6 shadow-[0_1px_2px_rgba(14,14,16,0.04),0_8px_24px_-12px_rgba(14,14,16,0.08)] transition-all duration-200 hover:border-[#FDE6D0] hover:shadow-[0_4px_12px_rgba(14,14,16,0.06),0_20px_36px_-14px_rgba(240,122,26,0.18)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDE6D0] text-[#F07A1A] transition-transform duration-200 group-hover:scale-105">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="inline-flex items-center rounded-full bg-[#FDE6D0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#17171A]">
            {vertical.model}
          </span>
        </div>

        <h3 className="mt-5 font-heading text-lg font-bold text-[#17171A] transition-colors group-hover:text-[#F07A1A]">
          {vertical.name}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-6 text-[#5B5650]">
          {vertical.cardSummary}
        </p>

        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F07A1A] transition-transform duration-200 group-hover:translate-x-0.5">
          {exploreLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </Link>
    </HoverLift>
  );
}
