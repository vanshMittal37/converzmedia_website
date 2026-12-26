import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Unified button system (reference agency style):
 * - Primary: orange gradient (#F7A23B -> #E8661A), white text, 10px radius, hover darker + lift + soft glow
 * - Secondary (on light): orange outline, orange text
 * - White (secondary on dark): white outline, white text
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07A1A] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[linear-gradient(135deg,#F7A23B_0%,#E8661A_100%)] text-white shadow-[0_8px_20px_-8px_rgba(240,122,26,0.5)] hover:bg-[#DB6410] hover:bg-none hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-6px_rgba(240,122,26,0.65)]",
        primary:
          "bg-[linear-gradient(135deg,#F7A23B_0%,#E8661A_100%)] text-white shadow-[0_8px_20px_-8px_rgba(240,122,26,0.5)] hover:bg-[#DB6410] hover:bg-none hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-6px_rgba(240,122,26,0.65)]",
        amber:
          "bg-[linear-gradient(135deg,#F7A23B_0%,#E8661A_100%)] text-white shadow-[0_8px_20px_-8px_rgba(240,122,26,0.5)] hover:bg-[#DB6410] hover:bg-none hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-6px_rgba(240,122,26,0.65)]",
        secondary:
          "bg-transparent text-[#DB6410] border border-[#F07A1A] hover:bg-[#FDE6D0] hover:-translate-y-0.5",
        outline:
          "bg-transparent text-[#DB6410] border border-[#F07A1A] hover:bg-[#FDE6D0] hover:-translate-y-0.5",
        ghost:
          "text-[#17171A] hover:bg-[#F5ECE1] hover:text-[#17171A]",
        white:
          "bg-transparent text-white border border-white/75 hover:bg-white/10 hover:border-white hover:-translate-y-0.5",
      },
      size: {
        default: "h-11 px-6 py-2.5 text-sm",
        sm: "h-10 rounded-[10px] px-5 text-sm",
        lg: "h-12 rounded-[10px] px-7 text-sm sm:text-base",
        icon: "h-10 w-10 rounded-[10px]",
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
