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
            className="relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-[0_24px_60px_-24px_rgba(11,27,63,0.38)] sm:px-12 sm:py-18"
            style={{
              background:
                "linear-gradient(125deg, #0B1B3F 0%, color-mix(in srgb, var(--theme-from, #2563EB) 80%, #0B1B3F) 55%, color-mix(in srgb, var(--theme-to, #06B6D4) 68%, #0B1B3F) 100%)",
            }}
          >
            <div
              className="hero-mesh-orb-a pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl"
              style={{ background: "var(--theme-to, #38BDF8)", opacity: 0.35 }}
              aria-hidden="true"
            />
            <div
              className="hero-mesh-orb-b pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl"
              style={{ background: "var(--theme-via, #7C3AED)", opacity: 0.32 }}
              aria-hidden="true"
            />
            <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-100 sm:text-lg">{subtitle}</p>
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
                    className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white/20 hover:text-white"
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
