import { BarChart3 } from "lucide-react";
import type { HomePageContent } from "@/lib/schemas";

export function ReportingMockup({
  mockup,
}: {
  mockup: HomePageContent["reporting"]["mockup"];
}) {
  const barHeights = ["h-16", "h-24", "h-14", "h-28", "h-20", "h-32", "h-22"];
  const channelColors = ["#0A7E82", "#38BDF8", "#06B6D4", "#0EA5A9"];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#CCFBF1] bg-white shadow-[0_20px_50px_-22px_rgba(14,165,169,0.2)]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
        <div>
          <p className="font-heading text-sm font-bold text-[#0B1F3A]">{mockup.title}</p>
          <p className="text-[11px] text-[#64748B]">{mockup.subtitle}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
          <BarChart3 className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      {/* Metric Labels (no fake numbers) */}
      <div className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-3">
        {mockup.metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
          >
            <p className="text-xs font-semibold text-[#64748B]">{metric.label}</p>
            <div className="mt-2.5 h-2.5 w-3/4 rounded-full bg-[#CCFBF1]">
              <div
                className="h-full rounded-full"
                style={{
                  width: idx === 0 ? "82%" : idx === 1 ? "74%" : "22%",
                  backgroundColor: idx === 2 ? "#0A7E82" : idx === 1 ? "#0EA5A9" : "#0A7E82",
                }}
              />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#0B1F3A]">{metric.tag}</p>
          </div>
        ))}
      </div>

      {/* Stylized Chart (no numbers) */}
      <div className="px-6 pb-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
              {mockup.chartTitle}
            </span>
            <span className="text-[11px] text-[#64748B]">{mockup.chartCaption}</span>
          </div>

          <div className="flex h-36 items-end justify-between gap-2.5 px-1">
            {barHeights.map((height, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={`w-full rounded-t-lg ${height}`}
                  style={{
                    background:
                      idx % 2 === 0
                        ? "linear-gradient(180deg, #0A7E82 0%, #38BDF8 100%)"
                        : "linear-gradient(180deg, #06B6D4 0%, #BAE6FD 100%)",
                    opacity: 0.88,
                  }}
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-3">
            {mockup.channelLabels.map((label, idx) => (
              <span key={label} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: channelColors[idx % channelColors.length] }}
                  aria-hidden="true"
                />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
