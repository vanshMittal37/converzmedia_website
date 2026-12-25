import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <Badge variant="default" className="mb-4">
          {eyebrow}
        </Badge>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-[#0A1F44] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-7 text-[#475569] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
