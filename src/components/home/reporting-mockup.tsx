import { BarChart3 } from "lucide-react";
import type { HomePageContent } from "@/lib/schemas";

export function ReportingMockup({
  mockup,
}: {
  mockup: HomePageContent["reporting"]["mockup"];
}) {
  const barHeights = ["h-16", "h-24", "h-14", "h-28", "h-20", "h-32", "h-22"];
  const channelColors = ["#F07A1A", "#F7A23B", "#F07A1A", "#F07A1A"];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#FDE6D0] bg-white shadow-[0_20px_50px_-22px_rgba(240,122,26,0.2)]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E7DDD1] bg-[#FBF6F0] px-6 py-4">
        <div>
          <p className="font-heading text-sm font-bold text-[#17171A]">{mockup.title}</p>
          <p className="text-[11px] text-[#756E66]">{mockup.subtitle}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5ECE1] text-[#F07A1A]">
          <BarChart3 className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      {/* Metric Labels (no fake numbers) */}
      <div className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-3">
        {mockup.metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] p-4"
          >
            <p className="text-xs font-semibold text-[#756E66]">{metric.label}</p>
            <div className="mt-2.5 h-2.5 w-3/4 rounded-full bg-[#FDE6D0]">
              <div
                className="h-full rounded-full"
                style={{
                  width: idx === 0 ? "82%" : idx === 1 ? "74%" : "22%",
                  backgroundColor: idx === 2 ? "#F07A1A" : idx === 1 ? "#F07A1A" : "#F07A1A",
                }}
              />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#17171A]">{metric.tag}</p>
          </div>
        ))}
      </div>

      {/* Stylized Chart (no numbers) */}
      <div className="px-6 pb-6">
        <div className="rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#17171A]">
              {mockup.chartTitle}
            </span>
            <span className="text-[11px] text-[#756E66]">{mockup.chartCaption}</span>
          </div>

          <div className="flex h-36 items-end justify-between gap-2.5 px-1">
            {barHeights.map((height, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className={`w-full rounded-t-lg ${height}`}
                  style={{
                    background:
                      idx % 2 === 0
                        ? "linear-gradient(180deg, #F07A1A 0%, #F7A23B 100%)"
                        : "linear-gradient(180deg, #F07A1A 0%, #FDE6D0 100%)",
                    opacity: 0.88,
                  }}
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E7DDD1] pt-3">
            {mockup.channelLabels.map((label, idx) => (
              <span key={label} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5650]">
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
