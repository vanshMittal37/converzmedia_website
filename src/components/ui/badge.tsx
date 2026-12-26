import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#FDE6D0] text-[#17171A] border border-[#FDE6D0]",
        primary: "bg-[#F07A1A] text-white",
        subtle: "bg-[#F5ECE1] text-[#17171A] border border-[#E7DDD1]",
        blue: "bg-[#FDE6D0] text-[#17171A] border border-[#FDE6D0]",
        orange: "bg-[#FDE6D0] text-[#17171A] border border-[#FDE6D0]",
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
