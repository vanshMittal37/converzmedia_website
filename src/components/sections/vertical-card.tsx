import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface VerticalCardProps {
  slug: string;
  name: string;
  description: string;
  color?: string;
  icon: string;
  badge?: string;
  ctaLabel?: string;
  className?: string;
}

export function VerticalCard({
  slug,
  name,
  description,
  icon,
  badge,
  ctaLabel = "Explore vertical",
  className,
}: VerticalCardProps) {
  const Icon = getIcon(icon);

  return (
    <Link
      href={`/verticals/${slug}`}
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(7,22,51,0.04),0_8px_24px_-12px_rgba(7,22,51,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#DCE9FF] hover:shadow-[0_4px_12px_rgba(7,22,51,0.06),0_20px_36px_-14px_rgba(11,99,246,0.18)]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DCE9FF] text-[#0B63F6] transition-transform duration-200 group-hover:scale-105">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        {badge && (
          <span className="inline-flex items-center rounded-full bg-[#DCE9FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0A1F44]">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-heading text-lg font-bold text-[#0A1F44] transition-colors group-hover:text-[#0B63F6]">
        {name}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-6 text-[#475569]">{description}</p>

      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B63F6] transition-transform duration-200 group-hover:translate-x-0.5">
        {ctaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </div>
    </Link>
  );
}
