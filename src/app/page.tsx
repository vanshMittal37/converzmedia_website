import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CTABand,
  FAQAccordion,
  FeatureCard,
  Reveal,
  Section,
  SectionHeading,
  StepCard,
  VerticalCard,
} from "@/components/sections";
import { LeadFlowIllustration } from "@/components/home/lead-flow-illustration";
import { ValidationMockup } from "@/components/home/validation-mockup";
import { ReportingMockup } from "@/components/home/reporting-mockup";
import { getAllVerticals, getHomePageContent, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getHomePageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/",
    ogImage: page.seo.ogImage,
  });
}

export default function HomePage() {
  const site = getSiteContent();
  const page = getHomePageContent();
  const verticals = getAllVerticals();

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pb-16 pt-12 sm:pb-24 sm:pt-16">
        {/* Optional muted looping video under white overlay */}
        {page.hero.video?.enabled && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster={page.hero.video.poster}
              className="h-full w-full object-cover opacity-20"
            >
              <source src={page.hero.video.src.replace(/\.mp4$/i, ".webm")} type="video/webm" />
              <source src={page.hero.video.src} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-white/75" />
          </div>
        )}

        {/* Soft animated blue/cyan mesh gradient */}
        <div
          className="hero-mesh-orb-a pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div
          className="hero-mesh-orb-b pointer-events-none absolute -bottom-32 -left-24 h-[440px] w-[440px] rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <Badge variant="default" className="mb-5">
                {page.hero.eyebrow}
              </Badge>
              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#0B1B3F] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {page.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#475569] sm:text-lg sm:leading-8">
                {page.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild variant="amber" size="lg">
                  <Link href={page.hero.primaryButton.href}>
                    {page.hero.primaryButton.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={page.hero.secondaryButton.href}>
                    {page.hero.secondaryButton.label}
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <LeadFlowIllustration diagram={page.hero.diagram} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (no numbers) */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-6">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {page.trustStrip.items.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-4 py-2 text-sm font-semibold text-[#0B1B3F] shadow-sm"
                >
                  <Icon className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PRIMARY SERVICE: CPL + SECONDARY: CPI */}
      <Section variant="white">
        <Reveal>
          <SectionHeading
            eyebrow={page.services.eyebrow}
            title={page.services.title}
            subtext={page.services.subtitle}
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Primary CPL Block (8 cols) */}
          <Reveal className="lg:col-span-8">
            <div className="h-full rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-8 shadow-[0_12px_32px_-16px_rgba(37,99,235,0.2)] sm:p-10">
              <div className="grid gap-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <Badge variant="primary" className="mb-4">
                    {page.services.primary.badge}
                  </Badge>
                  <h3 className="font-heading text-2xl font-extrabold text-[#0B1B3F] sm:text-3xl">
                    {page.services.primary.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#334155] sm:text-base sm:leading-7">
                    {page.services.primary.description}
                  </p>
                  <div className="mt-7">
                    <Button asChild variant="primary" size="lg">
                      <Link href={page.services.primary.cta.href}>
                        {page.services.primary.cta.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="grid gap-3 md:col-span-6">
                  {page.services.primary.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#DBEAFE] bg-white p-4"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-heading text-sm font-bold text-[#0B1B3F]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-5 text-[#475569]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Secondary CPI Card (4 cols) */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-[0_8px_24px_-12px_rgba(11,27,63,0.08)]">
              <Badge variant="cyan" className="mb-4 w-fit">
                {page.services.secondary.badge}
              </Badge>
              <h3 className="font-heading text-xl font-bold text-[#0B1B3F] sm:text-2xl">
                {page.services.secondary.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#475569]">
                {page.services.secondary.description}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {page.services.secondary.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm text-[#475569]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Button asChild variant="outline" className="w-full">
                  <Link href={page.services.secondary.cta.href}>
                    {page.services.secondary.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 4. TRAFFIC SOURCES */}
      <Section variant="slate">
        <Reveal>
          <SectionHeading
            eyebrow={page.trafficSources.eyebrow}
            title={page.trafficSources.title}
            subtext={page.trafficSources.subtitle}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {page.trafficSources.items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <FeatureCard
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5. VERTICALS GRID (8 color-coded cards) */}
      <Section variant="white">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={page.verticalsSection.eyebrow}
              title={page.verticalsSection.title}
              subtext={page.verticalsSection.subtitle}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Button asChild variant="outline">
              <Link href={page.verticalsSection.cta.href}>
                {page.verticalsSection.cta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {verticals.map((v, idx) => (
            <Reveal key={v.slug} delay={idx * 0.04}>
              <VerticalCard
                slug={v.slug}
                name={v.name}
                description={v.cardSummary}
                color={v.color}
                icon={v.icon}
                badge={v.model}
                ctaLabel={site.ui.exploreVerticalLabel}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6. HOW WE RUN YOUR CAMPAIGN (Understand -> Activate -> Optimize -> Scale) */}
      <Section variant="tinted">
        <Reveal>
          <SectionHeading
            eyebrow={page.process.eyebrow}
            title={page.process.title}
            subtext={page.process.subtitle}
            align="center"
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Animated horizontal connecting line (desktop) */}
          <div
            className="process-connector-line pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-1 rounded-full opacity-75 lg:block"
            aria-hidden="true"
          />
          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.process.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.06}>
                <StepCard
                  number={step.number}
                  title={step.title}
                  description={step.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. LEAD QUALITY & VALIDATION */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={page.quality.eyebrow}
              title={page.quality.title}
              subtext={page.quality.subtitle}
            />
            <ul className="mt-8 space-y-4">
              {page.quality.checks.map((check) => (
                <li key={check.label} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-heading text-sm font-bold text-[#0B1B3F]">
                      {check.label}
                    </p>
                    <p className="text-sm leading-6 text-[#475569]">{check.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button asChild variant="secondary">
                <Link href={page.quality.cta.href}>
                  {page.quality.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <ValidationMockup mockup={page.quality.mockup} />
          </Reveal>
        </div>
      </Section>

      {/* 8. TRACKING & REPORTING */}
      <Section variant="slate">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal delay={0.08} className="order-2 lg:order-1 lg:col-span-6">
            <ReportingMockup mockup={page.reporting.mockup} />
          </Reveal>

          <Reveal className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              eyebrow={page.reporting.eyebrow}
              title={page.reporting.title}
              subtext={page.reporting.subtitle}
            />
            <div className="mt-8 space-y-4">
              {page.reporting.bullets.map((bullet) => {
                const Icon = getIcon(bullet.icon);
                return (
                  <div
                    key={bullet.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1B3F]">
                        {bullet.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#475569]">
                        {bullet.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 9. TWO WAYS TO PARTNER */}
      <Section variant="white">
        <Reveal>
          <SectionHeading
            eyebrow={page.partners.eyebrow}
            title={page.partners.title}
            subtext={page.partners.subtitle}
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-8 sm:p-10">
              <Badge variant="primary" className="mb-4 w-fit">
                {page.partners.advertiser.badge}
              </Badge>
              <h3 className="font-heading text-2xl font-extrabold text-[#0B1B3F]">
                {page.partners.advertiser.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#334155]">
                {page.partners.advertiser.description}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {page.partners.advertiser.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm font-medium text-[#0B1B3F]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild variant="amber" size="lg">
                  <Link href={page.partners.advertiser.cta.href}>
                    {page.partners.advertiser.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 sm:p-10">
              <Badge variant="subtle" className="mb-4 w-fit">
                {page.partners.publisher.badge}
              </Badge>
              <h3 className="font-heading text-2xl font-extrabold text-[#0B1B3F]">
                {page.partners.publisher.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#475569]">
                {page.partners.publisher.description}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {page.partners.publisher.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild variant="outline" size="lg">
                  <Link href={page.partners.publisher.cta.href}>
                    {page.partners.publisher.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 10. FAQ (6 advertiser-focused questions + FAQPage JSON-LD) */}
      <Section variant="slate">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <FAQAccordion items={page.faq.items} withJsonLd />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 11. CTA BAND */}
      <CTABand
        title={page.finalCta.title}
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </>
  );
}
