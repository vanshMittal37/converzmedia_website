import { cn } from "@/lib/utils";

export function Marquee({
  items,
  variant = "light",
  className,
}: {
  items: string[];
  variant?: "light" | "navy";
  className?: string;
}) {
  const repeated = [...items, ...items, ...items];
  const isNavy = variant === "navy";

  return (
    <div
      className={cn(
        "marquee-wrapper relative overflow-hidden",
        isNavy
          ? "bg-[#071633] py-3.5 text-white"
          : "border-y border-[#E2E8F0] bg-white py-5",
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-12 sm:w-16",
          isNavy
            ? "bg-gradient-to-r from-[#071633] to-transparent"
            : "bg-gradient-to-r from-white to-transparent"
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-12 sm:w-16",
          isNavy
            ? "bg-gradient-to-l from-[#071633] to-transparent"
            : "bg-gradient-to-l from-white to-transparent"
        )}
      />
      <div className="marquee-track flex w-max items-center gap-6 sm:gap-8">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex shrink-0 items-center gap-6 sm:gap-8">
            <span
              className={cn(
                "font-heading text-xs font-bold uppercase tracking-wider sm:text-sm",
                isNavy ? "text-white" : "font-extrabold tracking-widest text-[#0A1F44] sm:text-base"
              )}
            >
              {label}
            </span>
            <span
              className={cn(
                "rounded-full bg-[#0B63F6]",
                isNavy ? "h-1.5 w-1.5" : "h-2 w-2"
              )}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
