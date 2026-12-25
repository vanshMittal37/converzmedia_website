import { Badge } from "@/components/ui/badge";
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
  const isNavy = tone === "navy";

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <Badge
          variant="default"
          className={cn(
            "mb-4",
            isNavy
              ? "border-white/25 bg-white/10 text-[#DCE9FF] backdrop-blur-sm"
              : "border-[#DCE9FF] bg-[#DCE9FF] text-[#0A1F44]"
          )}
        >
          {eyebrow}
        </Badge>
      )}
      <h2
        className={cn(
          "font-heading text-3xl font-extrabold tracking-tight sm:text-4xl",
          isNavy ? "text-white" : "text-[#0A1F44]"
        )}
      >
        {title}
      </h2>
      {subtext && (
        <p
          className={cn(
            "mt-4 text-base leading-7 sm:text-lg",
            isNavy ? "text-slate-200" : "text-[#475569]"
          )}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
