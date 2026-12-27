import { CountUpNumber, PremiumCard } from "@/components/motion/premium-card";
import { cn } from "@/lib/utils";

export interface StepCardProps {
  number: string;
  title: string;
  description: string;
  index?: number;
  className?: string;
}

export function StepCard({ number, title, description, index = 0, className }: StepCardProps) {
  return (
    <PremiumCard index={index} tone="light" radiusClass="rounded-[20px]" className={className}>
      <div
        className={cn(
          "relative flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-[0_1px_2px_rgba(14,14,16,0.03),0_10px_24px_-14px_rgba(14,14,16,0.1)]"
        )}
      >
        <span className="premium-card-icon theme-gradient-bg inline-flex h-11 w-11 items-center justify-center rounded-xl font-heading text-sm font-extrabold text-white shadow-md">
          <CountUpNumber value={number} />
        </span>
        <h3 className="mt-5 font-heading text-lg font-bold text-[#17171A]">{title}</h3>
        <p className="mt-2.5 text-sm leading-6 text-[#5B5650]">{description}</p>
      </div>
    </PremiumCard>
  );
}
