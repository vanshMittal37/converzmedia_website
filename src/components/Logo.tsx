import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  useSvgLogo = false,
  logoSrc = "/media/logo.svg",
  logoLightSrc = "/media/logo-light.svg",
  alt = "Converz Media",
  size = "md",
  className,
}: {
  variant?: "dark" | "light";
  useSvgLogo?: boolean;
  logoSrc?: string;
  logoLightSrc?: string;
  alt?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  if (useSvgLogo) {
    return (
      <Image
        src={variant === "light" ? logoLightSrc : logoSrc}
        alt={alt}
        width={size === "sm" ? 150 : 180}
        height={size === "sm" ? 30 : 36}
        priority
        className={cn(size === "sm" ? "h-7 w-auto" : "h-9 w-auto", className)}
      />
    );
  }

  const iconSize = size === "sm" ? 32 : 38;
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Simple original inline SVG: electric blue circular C with arrow */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_12px_rgba(29,91,255,0.35)]"
      >
        <path
          d="M28.5 11.5A12 12 0 1 0 28.5 28.5"
          stroke="#1D5BFF"
          strokeWidth="4.25"
          strokeLinecap="round"
        />
        <path
          d="M19 20H32.5M27.5 15L33 20L27.5 25"
          stroke={isLight ? "#38BDF8" : "#1D5BFF"}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading font-extrabold tracking-tight",
            size === "sm" ? "text-[1.1rem]" : "text-[1.28rem]",
            isLight ? "text-white" : "text-[#0B1B3F]"
          )}
        >
          converz
        </span>
        <span
          className={cn(
            "mt-[2px] font-heading font-bold uppercase tracking-[0.28em] text-[#1D5BFF]",
            size === "sm" ? "text-[8px]" : "text-[9px]"
          )}
        >
          MEDIA
        </span>
      </span>
    </span>
  );
}
