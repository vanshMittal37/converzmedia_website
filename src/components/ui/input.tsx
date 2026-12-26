import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-[#E7DDD1] bg-white px-4 py-2 text-sm text-[#17171A] placeholder:text-[#9A9289] transition-colors focus-visible:border-[#F07A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07A1A]/25 disabled:cursor-not-allowed disabled:opacity-50",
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
