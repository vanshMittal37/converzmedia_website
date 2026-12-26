import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-xl border border-[#E7DDD1] bg-white px-4 py-3 text-sm text-[#17171A] placeholder:text-[#9A9289] transition-colors focus-visible:border-[#F07A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07A1A]/25 disabled:cursor-not-allowed disabled:opacity-50",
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
