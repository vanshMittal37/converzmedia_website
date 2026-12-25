import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0A1F44] placeholder:text-[#94A3B8] transition-colors focus-visible:border-[#0B63F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6]/25 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
