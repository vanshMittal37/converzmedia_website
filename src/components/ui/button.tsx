import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "cta-gradient-animated text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)] hover:shadow-[0_12px_26px_-8px_rgba(37,99,235,0.65)] hover:-translate-y-0.5",
        primary:
          "cta-gradient-animated text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.55)] hover:shadow-[0_12px_26px_-8px_rgba(37,99,235,0.65)] hover:-translate-y-0.5",
        amber:
          "btn-amber-gradient-border font-bold text-[#0B1B3F] shadow-[0_10px_24px_-8px_rgba(245,158,11,0.5)] hover:text-[#0B1B3F] hover:-translate-y-0.5",
        secondary:
          "bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] hover:bg-[#DBEAFE]",
        outline:
          "bg-white text-[#0B1B3F] border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#F8FAFC]",
        ghost:
          "text-[#0B1B3F] hover:bg-[#EFF6FF] hover:text-[#2563EB]",
        white:
          "bg-white text-[#0B1B3F] shadow-sm hover:bg-[#EFF6FF] hover:text-[#1E3A8A] hover:-translate-y-0.5",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "h-12 rounded-xl px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
