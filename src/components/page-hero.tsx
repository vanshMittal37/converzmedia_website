import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/breadcrumbs";
import { FadeUp } from "@/components/motion";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  primaryButton,
  secondaryButton,
  accentColor,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  primaryButton?: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
  accentColor?: string;
}) {
  return (
    <section
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20"
      style={
        accentColor
          ? {
              backgroundImage: `radial-gradient(circle at 88% 15%, ${accentColor}16 0%, transparent 45%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)`,
            }
          : undefined
      }
    >
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />
        <FadeUp className="max-w-3xl">
          {accentColor ? (
            <span
              className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide"
              style={{
                backgroundColor: `${accentColor}14`,
                borderColor: `${accentColor}40`,
                color: accentColor,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              {eyebrow}
            </span>
          ) : (
            <Badge variant="default" className="mb-5">
              {eyebrow}
            </Badge>
          )}
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0A1F44] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#475569]">
            {subtitle}
          </p>
          {(primaryButton || secondaryButton) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primaryButton && (
                <Button asChild size="lg">
                  <Link href={primaryButton.href}>
                    {primaryButton.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              )}
              {secondaryButton && (
                <Button asChild variant="outline" size="lg">
                  <Link href={secondaryButton.href}>{secondaryButton.label}</Link>
                </Button>
              )}
            </div>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
