import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * One consistent button system across the entire site:
 * - Primary (default / primary / amber): solid teal (#0A7E82, WCAG AA w/ white text)
 * - Secondary (secondary / outline): navy outline
 * - White: light outline / surface button on dark navy bands
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A9] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#0A7E82] text-white shadow-sm hover:bg-[#08696D] hover:-translate-y-0.5",
        primary:
          "bg-[#0A7E82] text-white shadow-sm hover:bg-[#08696D] hover:-translate-y-0.5",
        amber:
          "bg-[#0A7E82] text-white shadow-sm hover:bg-[#08696D] hover:-translate-y-0.5",
        secondary:
          "bg-white text-[#0B1F3A] border border-[#0B1F3A] hover:bg-[#ECFEFF] hover:border-[#0EA5A9] hover:text-[#0A7E82]",
        outline:
          "bg-white text-[#0B1F3A] border border-[#0B1F3A] hover:bg-[#ECFEFF] hover:border-[#0EA5A9] hover:text-[#0A7E82]",
        ghost:
          "text-[#0B1F3A] hover:bg-[#ECFEFF] hover:text-[#0A7E82]",
        white:
          "bg-transparent text-white border border-white/60 hover:bg-white/10 hover:border-white hover:-translate-y-0.5",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-10 rounded-xl px-4 text-xs",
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
