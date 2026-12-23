import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] transition-colors focus-visible:border-[#0A7E82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7E82]/20 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
