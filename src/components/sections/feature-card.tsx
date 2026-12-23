import { getIcon } from "@/lib/icons";
import { cn, hexToRgba } from "@/lib/utils";

export interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  accentColor?: string;
  surface?: "white" | "tinted";
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  accentColor,
  surface = "white",
  className,
}: FeatureCardProps) {
  const Icon = getIcon(icon);

  return (
    <div
      className={cn(
        "led-border-card card-tilt gradient-border-card flex h-full flex-col rounded-2xl p-6 shadow-[0_1px_2px_rgba(11,27,63,0.04),0_8px_24px_-12px_rgba(11,27,63,0.08)]",
        surface === "tinted" && "theme-soft-bg border",
        className
      )}
    >
      <div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-xl",
          !accentColor && "theme-icon-chip"
        )}
        style={
          accentColor
            ? {
                backgroundColor: hexToRgba(accentColor, 0.14),
                color: accentColor,
              }
            : undefined
        }
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1B3F]">{title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-6 text-[#475569]">{description}</p>
    </div>
  );
}
