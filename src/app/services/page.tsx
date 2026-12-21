import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import {
  CTABand,
  FAQAccordion,
  FeatureCard,
  Reveal,
  Section,
  SectionHeading,
  StepCard,
} from "@/components/sections";
import { getAllVerticals, getServicesPageContent, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { hexToRgba } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const page = getServicesPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/services",
    ogImage: page.seo.ogImage,
  });
}

export default function ServicesPage() {
  const site = getSiteContent();
  const page = getServicesPageContent();
  const verticals = getAllVerticals();
  const verticalMap = new Map(verticals.map((v) => [v.slug, v]));

  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          name: page.cplSection.title,
          serviceType: "Cost Per Lead (CPL) Lead Generation",
          description: page.cplSection.description,
          path: "/services#cpl",
        })}
      />
      <JsonLd
        data={buildServiceJsonLd({
          name: page.cpiSection.title,
          serviceType: "Cost Per Install (CPI) Mobile App Acquisition",
          description: page.cpiSection.description,
          path: "/services#cpi",
        })}
      />

      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/services" },
        ]}
      />

      {/* Sticky In-Page Sub-Nav */}
      <nav
        aria-label="Service sections"
        className="sticky top-[76px] z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {page.subNav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-1.5 text-xs font-semibold text-[#0B1B3F] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* CPL Lead Generation (Largest Section) */}
      <Section id={page.cplSection.id} variant="white" className="scroll-mt-32">
        <Reveal className="max-w-3xl">
          <Badge variant="primary" className="mb-4">
            {page.cplSection.badge}
          </Badge>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0B1B3F] sm:text-4xl">
            {page.cplSection.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-[#475569]">{page.cplSection.description}</p>
        </Reveal>

        {/* Pricing Explanation Band */}
        <Reveal delay={0.05} className="mt-10">
          <div className="rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-7 sm:p-9">
            <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
              {page.cplSection.pricingTitle}
            </h3>
            <p className="mt-2 max-w-3xl text-base leading-7 text-[#334155]">
              {page.cplSection.pricingDescription}
            </p>
          </div>
        </Reveal>

        {/* Lead Types */}
        <div className="mt-12">
          <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
            {page.cplSection.leadTypesTitle}
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {page.cplSection.leadTypes.map((type, idx) => (
              <Reveal key={type.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-heading text-base font-bold text-[#0B1B3F]">
                        {type.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-6 text-[#475569]">
                        {type.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Delivery Methods */}
        <div className="mt-12">
          <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
            {page.cplSection.deliveryTitle}
          </h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.cplSection.deliveryMethods.map((method, idx) => (
              <Reveal key={method.title} delay={idx * 0.05}>
                <FeatureCard
                  icon={method.icon}
                  title={method.title}
                  description={method.description}
                />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-10">
          <Button asChild variant="amber" size="lg">
            <Link href={page.cplSection.cta.href}>
              {page.cplSection.cta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </Section>

      {/* Traffic Solutions with Vertical Color Pills */}
      <Section id={page.trafficSolutions.id} variant="slate" className="scroll-mt-32">
        <Reveal>
          <SectionHeading
            eyebrow={page.trafficSolutions.eyebrow}
            title={page.trafficSolutions.title}
            subtext={page.trafficSolutions.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {page.trafficSolutions.items.map((channel, idx) => {
            const Icon = getIcon(channel.icon);
            return (
              <Reveal key={channel.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_8px_24px_-12px_rgba(11,27,63,0.08)]">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
                      {channel.title}
                    </h3>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-6 text-[#475569]">
                    {channel.howItWorks}
                  </p>

                  <div className="mt-5 border-t border-[#F1F5F9] pt-4">
                    <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      Best-Fit Verticals
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {channel.bestFitSlugs.map((slug) => {
                        const v = verticalMap.get(slug);
                        if (!v) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/verticals/${v.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-opacity hover:opacity-80"
                            style={{
                              backgroundColor: hexToRgba(v.color, 0.12),
                              color: v.color,
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: v.color }}
                              aria-hidden="true"
                            />
                            {v.shortName}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Media Buying */}
      <Section id={page.mediaBuying.id} variant="white" className="scroll-mt-32">
        <Reveal>
          <SectionHeading
            eyebrow={page.mediaBuying.eyebrow}
            title={page.mediaBuying.title}
            subtext={page.mediaBuying.subtitle}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {page.mediaBuying.items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <FeatureCard
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Campaign Management — 5-Step Responsive Horizontal Stepper */}
      <Section id={page.campaignManagement.id} variant="tinted" className="scroll-mt-32">
        <Reveal>
          <SectionHeading
            eyebrow={page.campaignManagement.eyebrow}
            title={page.campaignManagement.title}
            subtext={page.campaignManagement.subtitle}
            align="center"
          />
        </Reveal>

        <div className="relative mt-14">
          <div
            className="process-connector-line pointer-events-none absolute left-[8%] right-[8%] top-11 hidden h-1 rounded-full opacity-75 lg:block"
            aria-hidden="true"
          />
          <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {page.campaignManagement.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.05}>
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

      {/* CPI Secondary Section (Smaller, Cyan Accent) */}
      <Section id={page.cpiSection.id} variant="white" className="scroll-mt-32">
        <div className="rounded-3xl border border-[#A5F3FC] bg-[#ECFEFF]/45 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <Badge variant="cyan" className="mb-4">
                {page.cpiSection.badge}
              </Badge>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0B1B3F] sm:text-3xl">
                {page.cpiSection.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#334155] sm:text-base">
                {page.cpiSection.description}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <Button asChild variant="outline" className="border-[#06B6D4] text-[#0E7490] hover:bg-[#ECFEFF]">
                <Link href={page.cpiSection.cta.href}>
                  {page.cpiSection.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {page.cpiSection.features.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 0.05}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  accentColor="#06B6D4"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Compact Old-Site Capabilities Band */}
      <Section variant="slate" size="sm">
        <Reveal>
          <SectionHeading
            eyebrow={page.coreCapabilities.eyebrow}
            title={page.coreCapabilities.title}
            align="center"
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.coreCapabilities.items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <FeatureCard
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section variant="white">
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

      <CTABand
        title={page.finalCta.title}
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </>
  );
}
