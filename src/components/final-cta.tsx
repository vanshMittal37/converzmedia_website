import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/motion";

export function FinalCta({
  title,
  subtitle,
  primaryButton,
  secondaryButton,
}: {
  title: string;
  subtitle: string;
  primaryButton: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
}) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1F3A] px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38BDF8]/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#0A7E82]/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">
                {subtitle}
              </p>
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
                    className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white hover:border-white/40"
                  >
                    <Link href={secondaryButton.href}>{secondaryButton.label}</Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
