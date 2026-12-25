import { CheckCircle2, ShieldCheck } from "lucide-react";
import type { HomePageContent } from "@/lib/schemas";

export function ValidationMockup({
  mockup,
}: {
  mockup: HomePageContent["quality"]["mockup"];
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#CBD5E1] bg-white shadow-[0_20px_50px_-22px_rgba(7,22,51,0.18)]">
      {/* Window Bar */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#0A1F44] px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B63F6]/30 text-[#60A5FA]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-heading text-sm font-bold">{mockup.title}</span>
        </div>
        <span className="rounded-full border border-[#60A5FA]/40 bg-[#60A5FA]/15 px-3 py-0.5 text-[11px] font-semibold text-[#7DD3FC]">
          {mockup.badge}
        </span>
      </div>

      {/* Checklist Rows */}
      <div className="divide-y divide-[#F1F5F9] p-2">
        {mockup.rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[#F8FAFC]"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0B63F6]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#0A1F44]">{row.name}</span>
            </div>
            <span className="shrink-0 rounded-full bg-[#EEF4FF] px-2.5 py-1 text-[11px] font-bold text-[#0B63F6]">
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-xs text-[#64748B]">
        {mockup.footerNote}
      </div>
    </div>
  );
}
