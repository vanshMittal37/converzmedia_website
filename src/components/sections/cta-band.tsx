import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/sections/reveal";

export interface CTABandProps {
  title: string;
  highlight?: string;
  subtitle: string;
  primaryButton: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
}

export function CTABand({
  title,
  highlight,
  subtitle,
  primaryButton,
  secondaryButton,
}: CTABandProps) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : null;

  return (
    <section className="bg-[#FBF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#0E0E10] px-6 py-12 shadow-[0_28px_64px_-24px_rgba(14,14,16,0.45)] sm:px-12 sm:py-16">
            {/* Soft orange edge glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-35 blur-[90px]"
              style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-[90px]"
              style={{ background: "radial-gradient(circle, #F7A23B 0%, transparent 70%)" }}
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {parts ? (
                    <>
                      {parts[0]}
                      <span className="text-[#F07A1A]">{highlight}</span>
                      {parts.slice(1).join(highlight)}
                    </>
                  ) : (
                    title
                  )}
                </h2>
                <p className="mt-3 text-base leading-7 text-[#B9B3AC] sm:text-lg">{subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button asChild variant="primary" size="lg">
                  <Link href={primaryButton.href}>
                    {primaryButton.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                {secondaryButton && (
                  <Button asChild variant="white" size="lg">
                    <Link href={secondaryButton.href}>
                      {secondaryButton.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
