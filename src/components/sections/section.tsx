import * as React from "react";
import { cn } from "@/lib/utils";

export type SectionVariant = "white" | "slate" | "tinted" | "navy";

const VARIANT_CLASSES: Record<SectionVariant, string> = {
  white: "bg-white text-[#475569]",
  slate: "bg-[#EEF4FF]/60 border-y border-[#E2E8F0] text-[#475569]",
  tinted: "bg-[#EEF4FF] border-y border-[#DCE9FF] text-[#475569]",
  navy: "bg-[#071633] text-slate-200",
};

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: SectionVariant;
  container?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Section({
  variant = "white",
  container = true,
  size = "md",
  className,
  children,
  ...props
}: SectionProps) {
  const paddingClass =
    size === "sm" ? "py-12 sm:py-16" : size === "lg" ? "py-20 sm:py-28" : "py-16 sm:py-20";

  return (
    <section
      className={cn("relative overflow-hidden", VARIANT_CLASSES[variant], paddingClass, className)}
      {...props}
    >
      {container ? (
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">{children}</div>
      ) : (
        children
      )}
    </section>
  );
}
