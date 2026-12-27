import { PremiumCard } from "@/components/motion/premium-card";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  accentColor?: string;
  surface?: "white" | "tinted";
  index?: number;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  surface = "white",
  index = 0,
  className,
}: FeatureCardProps) {
  const Icon = getIcon(icon);

  return (
    <PremiumCard index={index} tone="light" radiusClass="rounded-[20px]" className={className}>
      <div
        className={cn(
          "flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-[0_1px_2px_rgba(14,14,16,0.04),0_10px_28px_-14px_rgba(14,14,16,0.08)]",
          surface === "tinted" && "bg-[#F5ECE1]"
        )}
      >
        <div className="premium-card-icon flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-heading text-lg font-bold text-[#17171A]">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[#5B5650]">{description}</p>
      </div>
    </PremiumCard>
  );
}
