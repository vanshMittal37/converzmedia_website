import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PremiumCard } from "@/components/motion/premium-card";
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
  index?: number;
  className?: string;
}

export function VerticalCard({
  slug,
  name,
  description,
  icon,
  badge,
  ctaLabel = "Explore vertical",
  index = 0,
  className,
}: VerticalCardProps) {
  const Icon = getIcon(icon);

  return (
    <PremiumCard index={index} tone="light" radiusClass="rounded-[20px]" className={className}>
      <Link
        href={`/verticals/${slug}`}
        className={cn(
          "flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-[0_1px_2px_rgba(14,14,16,0.04),0_8px_24px_-12px_rgba(14,14,16,0.08)]"
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="premium-card-icon flex h-12 w-12 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>
          {badge && (
            <span className="inline-flex items-center rounded-full bg-[#FDE6D0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#17171A]">
              {badge}
            </span>
          )}
        </div>

        <h3 className="mt-5 font-heading text-lg font-bold text-[#17171A]">{name}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-6 text-[#5B5650]">{description}</p>

        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#DB6410]">
          {ctaLabel}
          <ArrowRight className="premium-card-arrow h-4 w-4" aria-hidden="true" />
        </div>
      </Link>
    </PremiumCard>
  );
}
