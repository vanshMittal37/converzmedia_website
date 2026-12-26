import { cn } from "@/lib/utils";

/** Subtle low-opacity navy/blue ambient glow only (no rainbow/multi-color blobs). */
export function GradientBlobs({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="hero-mesh-orb-a absolute -right-24 -top-28 h-[240px] w-[240px] rounded-full blur-3xl sm:h-[420px] sm:w-[420px]"
        style={{ background: "#F07A1A", opacity: 0.08 }}
      />
      <div
        className="hero-mesh-orb-b absolute -bottom-32 -left-24 h-[220px] w-[220px] rounded-full blur-3xl sm:h-[380px] sm:w-[380px]"
        style={{ background: "#232326", opacity: 0.1 }}
      />
    </div>
  );
}
