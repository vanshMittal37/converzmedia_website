import * as React from "react";
import { cn } from "@/lib/utils";

export type SectionVariant = "white" | "slate" | "tinted" | "navy";

const VARIANT_CLASSES: Record<SectionVariant, string> = {
  white: "bg-[#FBF6F0] text-[#5B5650]",
  slate: "bg-[#F5ECE1] border-y border-[#E7DDD1] text-[#5B5650]",
  tinted: "bg-[#F5ECE1] border-y border-[#FDE6D0] text-[#5B5650]",
  navy: "bg-[#0E0E10] text-[#B9B3AC]",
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
