import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#ECFEFF] text-[#1B3A63] border border-[#CCFBF1]",
        primary: "bg-[#0A7E82] text-white",
        subtle: "bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]",
        cyan: "bg-[#ECFEFF] text-[#0E7490] border border-[#A5F3FC]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
