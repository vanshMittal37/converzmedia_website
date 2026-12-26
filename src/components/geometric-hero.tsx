import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MagneticButton, RevealText } from "@/components/motion/index";
import { cn } from "@/lib/utils";

export type GeometricHeroVariant =
  | "circle"
  | "trapezium"
  | "angled"
  | "arch"
  | "square-offset"
  | "pill-split";

export interface GeometricHeroProps {
  variant: GeometricHeroVariant;
  breadcrumbs: Array<{ name: string; path: string }>;
  eyebrow: string;
  title: string;
  highlightPhrase?: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  primaryButton?: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
  /** Dark diagonal left swoosh matching the CPL/CPI reference image */
  darkLeft?: boolean;
  chips?: Array<{ label: string; sublabel: string }>;
}

/**
 * Clean, zero-blur geometric hero component.
 * Every photo displays at full natural clarity (no muddy colored fog or blur)
 * inside a distinct geometric frame per page: circle, trapezium, angled, arch, square-offset, pill-split.
 */
export function GeometricHero({
  variant,
  breadcrumbs,
  eyebrow,
  title,
  highlightPhrase,
  subtitle,
  imageSrc,
  imageAlt,
  primaryButton,
  secondaryButton,
  darkLeft = false,
  chips = [],
}: GeometricHeroProps) {
  const isDark = darkLeft;

  return (
    <section
      className={cn(
        "relative overflow-hidden py-14 sm:py-20 lg:py-24",
        isDark
          ? "bg-[linear-gradient(160deg,#0E0E10_0%,#17171A_68%,#232326_100%)] lg:bg-white lg:bg-none"
          : "bg-white"
      )}
    >
      {/* Clean sculpted curved/diagonal vector backdrop (desktop only for darkLeft split so mobile white text always has full navy contrast) */}
      {isDark ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          <defs>
            <linearGradient id="geo-dark-left" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E0E10" />
              <stop offset="65%" stopColor="#17171A" />
              <stop offset="100%" stopColor="#232326" />
            </linearGradient>
          </defs>
          <path
            d="M0 0H980C900 180 860 360 730 680H0V0Z"
            fill="url(#geo-dark-left)"
          />
          <path
            d="M980 0C920 190 885 370 765 680H720C845 360 885 180 960 0H980Z"
            fill="#F07A1A"
            fillOpacity="0.22"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 680"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M900 -40C1020 80 1120 160 1280 160C1380 160 1430 120 1480 60V720H820C910 580 1040 500 1200 460C1320 430 1410 350 1480 260"
            fill="#F5ECE1"
          />
          <path
            d="M1180 -20C1260 100 1350 160 1480 170V720H1020C1110 600 1230 530 1360 470C1410 445 1450 400 1480 350"
            fill="#FDE6D0"
            fillOpacity="0.45"
          />
        </svg>
      )}

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "mb-6",
            isDark &&
              "[&_a]:text-slate-300 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-400"
          )}
        >
          <Breadcrumbs items={breadcrumbs} />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <span
              className={cn(
                "mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider",
                isDark
                  ? "border-white/25 bg-white/10 text-[#F7A23B]"
                  : "border-[#D8CCC0] bg-white text-[#17171A] shadow-sm"
              )}
            >
              <span className="h-2 w-2 rounded-full bg-[#F07A1A]" aria-hidden="true" />
              {eyebrow}
            </span>

            <RevealText
              as="h1"
              text={title}
              highlightPhrase={highlightPhrase}
              className={cn(
                "font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.35rem]",
                isDark ? "text-white" : "text-[#17171A]"
              )}
              highlightClassName={isDark ? "text-[#F7A23B]" : "text-[#F07A1A]"}
            />

            <p
              className={cn(
                "mt-5 max-w-lg text-base leading-7 sm:text-[1.0625rem] sm:leading-8",
                isDark ? "text-slate-200" : "text-[#5B5650]"
              )}
            >
              {subtitle}
            </p>

            {(primaryButton || secondaryButton) && (
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {primaryButton && (
                  <MagneticButton href={primaryButton.href} variant="theme">
                    {primaryButton.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                )}
                {secondaryButton && (
                  <Link
                    href={secondaryButton.href}
                    className={cn(
                      "inline-flex h-12 items-center justify-center rounded-xl border px-7 text-sm font-bold transition-colors sm:text-base",
                      isDark
                        ? "border-white/45 bg-transparent text-white hover:border-white hover:bg-white/10"
                        : "border-[#17171A] bg-white text-[#17171A] hover:border-[#F07A1A] hover:bg-[#F5ECE1] hover:text-[#F07A1A]"
                    )}
                  >
                    {secondaryButton.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Clean, Sharp, Un-blurred Geometric Photo Frame */}
          <div className="relative flex justify-center lg:col-span-6">
            {variant === "circle" && (
              <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[380px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-4 h-full w-full rounded-full border-2 border-[#F07A1A]/40 bg-[#F5ECE1]"
                />
                <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white shadow-[0_24px_60px_-22px_rgba(14,14,16,0.28)]">
                  <Image src={imageSrc} alt={imageAlt} fill priority sizes="400px" className="object-cover" />
                </div>
              </div>
            )}

            {variant === "trapezium" && (
              <div className="relative w-full max-w-[540px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-[#F07A1A]"
                  style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
                />
                <div
                  className="relative h-[300px] w-full overflow-hidden border-2 border-white bg-[#FBF6F0] shadow-2xl sm:h-[360px]"
                  style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
                >
                  <Image src={imageSrc} alt={imageAlt} fill priority sizes="560px" className="object-cover" />
                </div>
              </div>
            )}

            {variant === "angled" && (
              <div className="relative w-full max-w-[540px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2deg] rounded-[28px] bg-[#F07A1A]"
                />
                <div className="relative h-[300px] w-full -rotate-[1.5deg] overflow-hidden rounded-[28px] border-4 border-white bg-white shadow-[0_24px_60px_-20px_rgba(14,14,16,0.25)] sm:h-[360px]">
                  <Image src={imageSrc} alt={imageAlt} fill priority sizes="560px" className="object-cover" />
                </div>
              </div>
            )}

            {variant === "arch" && (
              <div className="relative w-full max-w-[420px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-4 top-5 left-4 rounded-t-full rounded-b-[28px] bg-[#FDE6D0]"
                />
                <div className="relative h-[340px] w-full overflow-hidden rounded-t-full rounded-b-[28px] border-4 border-white shadow-[0_24px_60px_-22px_rgba(14,14,16,0.25)] sm:h-[400px]">
                  <Image src={imageSrc} alt={imageAlt} fill priority sizes="440px" className="object-cover" />
                </div>
              </div>
            )}

            {variant === "square-offset" && (
              <div className="relative w-full max-w-[480px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -left-4 right-5 top-5 rounded-3xl border-2 border-[#F07A1A] bg-[#F5ECE1]"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white shadow-[0_24px_60px_-20px_rgba(14,14,16,0.25)]">
                  <Image src={imageSrc} alt={imageAlt} fill priority sizes="500px" className="object-cover" />
                </div>
              </div>
            )}

            {variant === "pill-split" && (
              <div className="relative w-full max-w-[540px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 left-3 top-3 rounded-[999px] bg-[#FDE6D0]"
                />
                <div className="relative h-[260px] w-full overflow-hidden rounded-[999px] border-4 border-white shadow-[0_24px_60px_-20px_rgba(14,14,16,0.24)] sm:h-[310px]">
                  <Image src={imageSrc} alt={imageAlt} fill priority sizes="560px" className="object-cover" />
                </div>
              </div>
            )}

            {/* Optional Crisp Solid White Floating Chips (zero blur!) */}
            {chips.length > 0 && (
              <div className="absolute -bottom-5 left-2 right-2 z-20 flex flex-wrap justify-center gap-2.5 sm:left-4 sm:right-4">
                {chips.slice(0, 2).map((chip) => (
                  <div
                    key={chip.label}
                    className="rounded-xl border border-[#E7DDD1] bg-white px-4 py-2.5 shadow-[0_12px_30px_-10px_rgba(14,14,16,0.2)]"
                  >
                    <p className="font-heading text-xs font-extrabold text-[#17171A]">
                      {chip.label}
                    </p>
                    <p className="text-[11px] text-[#756E66]">{chip.sublabel}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
