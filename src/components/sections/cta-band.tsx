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
          <div
            className="relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-[0_24px_60px_-24px_rgba(6,20,46,0.35)] sm:px-12 sm:py-18"
            style={{
              background: "linear-gradient(135deg, #06142E 0%, #1B3A63 100%)",
            }}
          >
            <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">{subtitle}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button asChild variant="primary" size="lg">
                  <Link href={primaryButton.href}>
                    {primaryButton.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                {secondaryButton && (
                  <Button asChild variant="white" size="lg">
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
