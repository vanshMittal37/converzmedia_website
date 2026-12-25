import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#DCE9FF] text-[#0A1F44] border border-[#DCE9FF]",
        primary: "bg-[#0B63F6] text-white",
        subtle: "bg-[#EEF4FF] text-[#0A1F44] border border-[#E2E8F0]",
        blue: "bg-[#DCE9FF] text-[#0A1F44] border border-[#DCE9FF]",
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
