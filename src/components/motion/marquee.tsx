import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className={cn(
        "marquee-wrapper relative overflow-hidden border-y border-[#E2E8F0] bg-white py-5",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
      />
      <div className="marquee-track flex w-max items-center gap-6">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex shrink-0 items-center gap-6">
            <span className="font-heading text-sm font-extrabold uppercase tracking-widest text-[#0B1B3F] sm:text-base">
              {label}
            </span>
            <span
              className="theme-gradient-bg h-2 w-2 rounded-full"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
