import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * One consistent button system across the entire site:
 * - Primary (default / primary / amber): solid electric blue (#0B63F6, white text, WCAG AA)
 * - Secondary (secondary / outline): navy outline on white; hover fills navy
 * - White: white outline on dark navy surfaces; hover fills white/10 or navy-700
 * - Fully rounded pill radius matching the client reference
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#0B63F6] text-white shadow-sm hover:bg-[#0A52CC] hover:-translate-y-0.5",
        primary:
          "bg-[#0B63F6] text-white shadow-sm hover:bg-[#0A52CC] hover:-translate-y-0.5",
        amber:
          "bg-[#0B63F6] text-white shadow-sm hover:bg-[#0A52CC] hover:-translate-y-0.5",
        secondary:
          "bg-white text-[#0A1F44] border border-[#0A1F44] hover:bg-[#0A1F44] hover:text-white hover:-translate-y-0.5",
        outline:
          "bg-white text-[#0A1F44] border border-[#0A1F44] hover:bg-[#0A1F44] hover:text-white hover:-translate-y-0.5",
        ghost:
          "text-[#0A1F44] hover:bg-[#DCE9FF] hover:text-[#0A1F44]",
        white:
          "bg-transparent text-white border border-white/75 hover:bg-[#1E3A6E] hover:border-white hover:-translate-y-0.5",
      },
      size: {
        default: "h-12 px-7 py-2.5 text-sm sm:text-base",
        sm: "h-10 rounded-full px-5 text-sm",
        lg: "h-12 rounded-full px-7 text-base",
        icon: "h-10 w-10 rounded-full",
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
