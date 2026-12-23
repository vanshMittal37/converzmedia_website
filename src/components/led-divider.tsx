import { cn } from "@/lib/utils";

export function LedDivider({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("led-divider", className)} />;
}
