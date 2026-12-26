import { CheckCircle2, ShieldCheck } from "lucide-react";
import type { HomePageContent } from "@/lib/schemas";

export function ValidationMockup({
  mockup,
}: {
  mockup: HomePageContent["quality"]["mockup"];
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#D8CCC0] bg-white shadow-[0_20px_50px_-22px_rgba(14,14,16,0.18)]">
      {/* Window Bar */}
      <div className="flex items-center justify-between border-b border-[#E7DDD1] bg-[#17171A] px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F07A1A]/30 text-[#F7A23B]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-heading text-sm font-bold">{mockup.title}</span>
        </div>
        <span className="rounded-full border border-[#F7A23B]/40 bg-[#F7A23B]/15 px-3 py-0.5 text-[11px] font-semibold text-[#F7A23B]">
          {mockup.badge}
        </span>
      </div>

      {/* Checklist Rows */}
      <div className="divide-y divide-[#F5ECE1] p-2">
        {mockup.rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 transition-colors hover:bg-[#FBF6F0]"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F07A1A]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#17171A]">{row.name}</span>
            </div>
            <span className="shrink-0 rounded-full bg-[#F5ECE1] px-2.5 py-1 text-[11px] font-bold text-[#F07A1A]">
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-[#E7DDD1] bg-[#FBF6F0] px-5 py-3 text-xs text-[#756E66]">
        {mockup.footerNote}
      </div>
    </div>
  );
}
