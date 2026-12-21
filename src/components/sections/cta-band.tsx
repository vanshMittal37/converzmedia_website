import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/sections/reveal";

export interface CTABandProps {
  title: string;
  subtitle: string;
  primaryButton: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
}

export function CTABand({
  title,
  subtitle,
  primaryButton,
  secondaryButton,
}: CTABandProps) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1B3F] px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              className="footer-glow-primary pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <div
              className="footer-glow-secondary pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">{subtitle}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button asChild variant="amber" size="lg">
                  <Link href={primaryButton.href}>
                    {primaryButton.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                {secondaryButton && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/20 hover:text-white"
                  >
                    <Link href={secondaryButton.href}>{secondaryButton.label}</Link>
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
