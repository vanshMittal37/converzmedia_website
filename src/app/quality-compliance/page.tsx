import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABand, FeatureCard, Reveal, Section, SectionHeading } from "@/components/sections";
import { getQualityPageContent, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getQualityPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/quality-compliance",
    ogImage: page.seo.ogImage,
  });
}

export default function QualityCompliancePage() {
  const site = getSiteContent();
  const page = getQualityPageContent();
  const confirmedCommitments = page.commitments.items.filter((item) => item.confirmed);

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
          { name: page.hero.eyebrow, path: "/quality-compliance" },
        ]}
      />

      {/* Animated Vertical Stepper: Lead Validation Pipeline */}
      <Section variant="white">
        <Reveal>
          <SectionHeading
            eyebrow={page.pipeline.eyebrow}
            title={page.pipeline.title}
            subtext={page.pipeline.subtitle}
            align="center"
          />
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl">
          {/* Vertical animated line */}
          <div
            className="pointer-events-none absolute bottom-6 left-7 top-6 w-0.5 bg-gradient-to-b from-[#2563EB] via-[#06B6D4] to-[#38BDF8] sm:left-8"
            aria-hidden="true"
          />

          <ol className="space-y-6">
            {page.pipeline.steps.map((step, idx) => {
              const Icon = getIcon(step.icon ?? "ShieldCheck");
              return (
                <li key={step.number}>
                  <Reveal delay={idx * 0.06} className="relative flex items-start gap-5 sm:gap-6">
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)] sm:h-16 sm:w-16">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                    </div>
                    <div className="flex-1 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-sm">
                      <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                        Step {step.number}
                      </span>
                      <h3 className="mt-1 font-heading text-xl font-bold text-[#0B1B3F]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#475569]">{step.description}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      {/* Compliance Commitments (only items with confirmed: true render) */}
      <Section variant="slate">
        <Reveal>
          <SectionHeading
            eyebrow={page.commitments.eyebrow}
            title={page.commitments.title}
            subtext={page.commitments.subtitle}
          />
        </Reveal>

        {confirmedCommitments.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {confirmedCommitments.map((item, idx) => (
              <Reveal key={item.key} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#BFDBFE] bg-white p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1B3F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.08} className="mt-10">
            <div className="flex items-start gap-4 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-7">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <p className="text-sm leading-7 text-[#334155] sm:text-base">
                {page.commitments.fallbackMessage}
              </p>
            </div>
          </Reveal>
        )}
      </Section>

      {/* Publisher Traffic Standards */}
      <Section variant="white">
        <Reveal>
          <SectionHeading
            eyebrow={page.publisherStandards.eyebrow}
            title={page.publisherStandards.title}
            subtext={page.publisherStandards.subtitle}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {page.publisherStandards.items.map((item, idx) => (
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

      {/* Reporting Transparency */}
      <Section variant="tinted" size="sm">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={page.reportingTransparency.eyebrow}
              title={page.reportingTransparency.title}
              subtext={page.reportingTransparency.subtitle}
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <ul className="space-y-3.5 rounded-3xl border border-[#BFDBFE] bg-white p-7 shadow-sm">
              {page.reportingTransparency.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#0B1B3F]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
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
