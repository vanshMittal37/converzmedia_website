import { cn } from "@/lib/utils";

export function GradientBlobs({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="hero-mesh-orb-a absolute -right-24 -top-28 h-[240px] w-[240px] rounded-full blur-2xl sm:h-[420px] sm:w-[420px] sm:blur-3xl"
        style={{ background: "var(--theme-to, #06B6D4)", opacity: 0.22 }}
      />
      <div
        className="hero-mesh-orb-b absolute -bottom-32 -left-24 h-[220px] w-[220px] rounded-full blur-2xl sm:h-[400px] sm:w-[400px] sm:blur-3xl"
        style={{ background: "var(--theme-via, #7C3AED)", opacity: 0.2 }}
      />
      <div
        className="hero-mesh-orb-a hidden sm:block sm:absolute sm:left-1/3 sm:top-1/3 sm:h-[300px] sm:w-[300px] sm:rounded-full sm:blur-3xl"
        style={{ background: "var(--theme-from, #2563EB)", opacity: 0.16 }}
      />
    </div>
  );
}
