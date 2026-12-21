import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { AdvertiserInquiryForm } from "@/components/advertiser-inquiry-form";
import { ReportingMockup } from "@/components/home/reporting-mockup";
import {
  CTABand,
  FAQAccordion,
  FeatureCard,
  Reveal,
  Section,
  SectionHeading,
  StepCard,
} from "@/components/sections";
import { getAdvertisersPageContent, getAllVerticals, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";
import { hexToRgba } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const page = getAdvertisersPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/advertisers",
    ogImage: page.seo.ogImage,
  });
}

export default async function AdvertisersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const rawVertical = Array.isArray(resolvedParams.vertical)
    ? resolvedParams.vertical[0]
    : resolvedParams.vertical;
  const site = getSiteContent();
  const page = getAdvertisersPageContent();
  const verticals = getAllVerticals();
  const verticalMap = new Map(verticals.map((v) => [v.slug, v]));
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined;

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/advertisers" },
        ]}
      />

      {/* 6 Benefits */}
      <Section variant="white">
        <Reveal>
          <SectionHeading
            eyebrow={page.benefits.eyebrow}
            title={page.benefits.title}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {page.benefits.items.map((item, idx) => (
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

      {/* What You Can Buy (Per Vertical w/ Color Pills) */}
      <Section variant="slate">
        <Reveal>
          <SectionHeading
            eyebrow={page.whatYouCanBuy.eyebrow}
            title={page.whatYouCanBuy.title}
            subtext={page.whatYouCanBuy.subtitle}
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.whatYouCanBuy.items.map((item, idx) => {
            const v = verticalMap.get(item.verticalSlug);
            const color = v?.color ?? "#2563EB";
            return (
              <Reveal key={item.verticalSlug} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                  <Link
                    href={`/verticals/${item.verticalSlug}`}
                    className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: hexToRgba(color, 0.12),
                      color,
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    {v?.shortName ?? item.verticalSlug}
                  </Link>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#0B1B3F]">
                    {item.leadType}
                  </h3>
                  <ul className="mt-3 flex-1 space-y-1.5">
                    {item.filters.map((filter) => (
                      <li key={filter} className="text-xs leading-5 text-[#475569]">
                        • {filter}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* 4-Step Onboarding */}
      <Section variant="tinted">
        <Reveal>
          <SectionHeading
            eyebrow={page.onboarding.eyebrow}
            title={page.onboarding.title}
            align="center"
          />
        </Reveal>
        <div className="relative mt-14">
          <div
            className="process-connector-line pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-1 rounded-full opacity-75 lg:block"
            aria-hidden="true"
          />
          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.onboarding.steps.map((step, idx) => (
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

      {/* Lead Quality Guarantee / Returns Policy */}
      <Section variant="white" size="sm">
        <Reveal>
          <div className="rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  {page.guarantee.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1B3F] sm:text-3xl">
                  {page.guarantee.title}
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-base leading-7 text-[#334155]">{page.guarantee.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {page.guarantee.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-[#0B1B3F]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Tracking & Reporting */}
      <Section variant="slate">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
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
                    className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1B3F]">
                        {bullet.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#475569]">{bullet.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <ReportingMockup mockup={page.reporting.mockup} />
          </Reveal>
        </div>
      </Section>

      {/* Advertiser Inquiry Form (#inquiry) */}
      <Section id="inquiry" variant="white" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow={page.inquiryForm.eyebrow}
              title={page.inquiryForm.title}
              subtext={page.inquiryForm.subtitle}
              align="center"
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-10">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-[0_16px_40px_-20px_rgba(11,27,63,0.12)] sm:p-10">
              <AdvertiserInquiryForm
                content={page.inquiryForm}
                verticals={verticals.map((v) => ({
                  slug: v.slug,
                  name: v.name,
                  color: v.color,
                }))}
                initialVerticalSlug={rawVertical}
                turnstileSiteKey={turnstileSiteKey}
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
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

      <CTABand
        title={page.finalCta.title}
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </>
  );
}
