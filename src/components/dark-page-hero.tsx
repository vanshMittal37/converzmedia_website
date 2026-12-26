import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MagneticButton, ParallaxImage, RevealText } from "@/components/motion/index";
import { TileEntrance } from "@/components/motion/tiles";

export interface DarkPageHeroProps {
  breadcrumbs: Array<{ name: string; path: string }>;
  eyebrow: string;
  title: string;
  highlightPhrase?: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  primaryButton?: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
}

export function DarkPageHero({
  breadcrumbs,
  eyebrow,
  title,
  highlightPhrase,
  subtitle,
  imageSrc,
  imageAlt,
  primaryButton,
  secondaryButton,
}: DarkPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0E0E10] pb-14 pt-10 text-white sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
      {/* Breathing warm orange glows */}
      <div
        aria-hidden="true"
        className="orange-glow-breathe pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full blur-[120px]"
        style={{
          background: "radial-gradient(circle, #F7A23B 0%, #E8661A 45%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[300px] w-[300px] rounded-full opacity-20 blur-[100px]"
        style={{
          background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)",
        }}
      />

      {/* Thin curved orange lines on the right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      >
        <path
          d="M800 640C960 400 1140 160 1480 -40"
          stroke="#F07A1A"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <path
          d="M860 640C1020 410 1200 190 1480 30"
          stroke="#F7A23B"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 [&_a]:text-[#B9B3AC] [&_a:hover]:text-[#F7A23B] [&_li>span]:text-[#B9B3AC] [&_svg]:text-[#756E66]">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#F07A1A]" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F7A23B] sm:text-xs">
                {eyebrow}
              </p>
            </div>

            <RevealText
              as="h1"
              text={title}
              highlightPhrase={highlightPhrase}
              className="font-heading text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.35rem]"
              highlightClassName="orange-gradient-text italic pr-1.5"
            />

            <p className="mt-5 max-w-lg text-base leading-7 text-[#B9B3AC] sm:text-[1.05rem] sm:leading-8">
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
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-white/75 bg-transparent px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07A1A]"
                  >
                    {secondaryButton.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          <TileEntrance variant="E2" index={1} className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[580px]">
              <div
                aria-hidden="true"
                className="hero-slant-frame orange-glow-breathe absolute -inset-1.5 bg-[linear-gradient(135deg,#F7A23B_0%,#E8661A_55%,transparent_100%)] blur-[10px]"
              />
              <div className="hero-slant-frame relative h-[280px] w-full overflow-hidden border border-[#F07A1A]/50 bg-[#17171A] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.75)] sm:h-[340px] lg:h-[380px]">
                <ParallaxImage
                  src={imageSrc}
                  alt={imageAlt}
                  priority
                  className="h-full w-full"
                  imageClassName="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0E0E10]/30 via-transparent to-[#F07A1A]/10"
                />
              </div>
            </div>
          </TileEntrance>
        </div>
      </div>
    </section>
  );
}
