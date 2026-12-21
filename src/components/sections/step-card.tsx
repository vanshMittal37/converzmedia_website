import { cn } from "@/lib/utils";

export interface StepCardProps {
  number: string;
  title: string;
  description: string;
  className?: string;
}

export function StepCard({ number, title, description, className }: StepCardProps) {
  return (
    <div
      className={cn(
        "card-tilt relative flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(11,27,63,0.03),0_10px_24px_-14px_rgba(11,27,63,0.1)]",
        className
      )}
    >
      <span className="theme-gradient-bg inline-flex h-11 w-11 items-center justify-center rounded-xl font-heading text-sm font-extrabold text-white shadow-md">
        {number}
      </span>
      <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1B3F]">{title}</h3>
      <p className="mt-2.5 text-sm leading-6 text-[#475569]">{description}</p>
    </div>
  );
}
