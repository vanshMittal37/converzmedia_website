import { cn } from "@/lib/utils";

/** Subtle low-opacity navy/teal ambient glow only (no rainbow/multi-color blobs). */
export function GradientBlobs({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="hero-mesh-orb-a absolute -right-24 -top-28 h-[240px] w-[240px] rounded-full blur-3xl sm:h-[420px] sm:w-[420px]"
        style={{ background: "#0EA5A9", opacity: 0.08 }}
      />
      <div
        className="hero-mesh-orb-b absolute -bottom-32 -left-24 h-[220px] w-[220px] rounded-full blur-3xl sm:h-[380px] sm:w-[380px]"
        style={{ background: "#1B3A63", opacity: 0.1 }}
      />
    </div>
  );
}
