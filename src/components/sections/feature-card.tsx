import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  accentColor?: string;
  surface?: "white" | "tinted";
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  surface = "white",
  className,
}: FeatureCardProps) {
  const Icon = getIcon(icon);

  return (
    <div
      className={cn(
        "group flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-[0_1px_2px_rgba(14,14,16,0.04),0_10px_28px_-14px_rgba(14,14,16,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_18px_36px_-16px_rgba(240,122,26,0.22)]",
        surface === "tinted" && "bg-[#F5ECE1]",
        className
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410] transition-transform duration-200 group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-heading text-lg font-bold text-[#17171A]">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#5B5650]">{description}</p>
    </div>
  );
}
