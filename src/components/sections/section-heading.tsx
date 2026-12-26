import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtext?: string;
  align?: "left" | "center";
  tone?: "light" | "navy";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtext,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "navy";

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]",
            isDark ? "text-[#F7A23B]" : "text-[#DB6410]",
            align === "center" && "justify-center"
          )}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]"
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-3xl font-extrabold tracking-tight sm:text-4xl",
          isDark ? "text-white" : "text-[#17171A]"
        )}
      >
        {title}
      </h2>
      {subtext && (
        <p
          className={cn(
            "mt-4 text-base leading-7 sm:text-lg",
            isDark ? "text-[#B9B3AC]" : "text-[#5B5650]"
          )}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
