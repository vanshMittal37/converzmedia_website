import type { Metadata } from "next";
import { CheckCircle2, XCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PublisherRegistrationForm } from "@/components/publisher-registration-form";
import {
  CTABand,
  FAQAccordion,
  FeatureCard,
  Reveal,
  Section,
  SectionHeading,
  StepCard,
} from "@/components/sections";
import { getAllVerticals, getPublishersPageContent, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getPublishersPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/publishers",
    ogImage: page.seo.ogImage,
  });
}

export default function PublishersPage() {
  const site = getSiteContent();
  const page = getPublishersPageContent();
  const verticals = getAllVerticals();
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
          { name: page.hero.eyebrow, path: "/publishers" },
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
                accentColor="#06B6D4"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Traffic Accepted / Not Accepted */}
      <Section variant="slate">
        <Reveal>
          <SectionHeading
            eyebrow={page.approvedTraffic.eyebrow}
            title={page.approvedTraffic.title}
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-[#A7F3D0] bg-white p-8">
              <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
                {page.approvedTraffic.allowedTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {page.approvedTraffic.allowed.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-red-200 bg-white p-8">
              <h3 className="font-heading text-xl font-bold text-[#0B1B3F]">
                {page.approvedTraffic.prohibitedTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {page.approvedTraffic.prohibited.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]">
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* How It Works */}
      <Section variant="tinted">
        <Reveal>
          <SectionHeading
            eyebrow={page.howItWorks.eyebrow}
            title={page.howItWorks.title}
            align="center"
          />
        </Reveal>
        <div className="relative mt-14">
          <div
            className="process-connector-line pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-1 rounded-full opacity-75 lg:block"
            aria-hidden="true"
          />
          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.howItWorks.steps.map((step, idx) => (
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

      {/* Publisher Registration Form (#register) */}
      <Section id="register" variant="white" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow={page.registerForm.eyebrow}
              title={page.registerForm.title}
              subtext={page.registerForm.subtitle}
              align="center"
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-10">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-[0_16px_40px_-20px_rgba(11,27,63,0.12)] sm:p-10">
              <PublisherRegistrationForm
                content={page.registerForm}
                verticals={verticals.map((v) => ({
                  slug: v.slug,
                  name: v.name,
                  color: v.color,
                }))}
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
