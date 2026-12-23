import { getIcon } from "@/lib/icons";

export interface MarqueeItem {
  icon: string;
  label: string;
}

export function MarqueeStrip({ items }: { items: MarqueeItem[] }) {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="marquee-wrapper overflow-hidden border-b border-[#E2E8F0] bg-white py-4">
      <div className="marquee-track flex w-max items-center gap-4">
        {repeated.map((item, idx) => {
          const Icon = getIcon(item.icon);
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] shadow-sm sm:text-sm"
            >
              <span className="theme-icon-chip flex h-6 w-6 items-center justify-center rounded-full">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
