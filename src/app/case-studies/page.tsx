import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { DarkPageHero } from "@/components/dark-page-hero";
import { Badge } from "@/components/ui/badge";
import { PageTheme } from "@/components/page-theme";
import { CTABand, Section, SectionHeading } from "@/components/sections";
import { getCaseStudiesPageContent, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getCaseStudiesPageContent();
  const base = buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/case-studies",
    ogImage: page.seo.ogImage,
  });

  return {
    ...base,
    robots: {
      index: page.published,
      follow: page.published,
    },
  };
}

export default function CaseStudiesPage() {
  const site = getSiteContent();
  const page = getCaseStudiesPageContent();
  const hasRealStudies = page.published && page.caseStudies.length > 0;

  return (
    <PageTheme theme="home">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.title, path: "/case-studies" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Case Studies"
        subtitle={page.hero.subtitle}
        imageSrc="/media/dashboard.webp"
        imageAlt="Warm orange analytics dashboard showing campaign performance"
      />

      {/* 2. CREAM-50: Case Study Cards or Upcoming Placeholders */}
      <Section variant="white">
        {hasRealStudies ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.caseStudies.map((study) => (
              <article
                key={`${study.vertical}-${study.title}`}
                className="flex h-full flex-col rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_18px_36px_-16px_rgba(240,122,26,0.22)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="orange">{study.vertical}</Badge>
                  <span className="text-xs font-medium text-[#756E66]">{study.date}</span>
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-[#17171A]">
                  {study.title}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-6 text-[#5B5650]">
                  <p>
                    <strong className="text-[#17171A]">Challenge:</strong> {study.challenge}
                  </p>
                  <p>
                    <strong className="text-[#17171A]">Approach:</strong> {study.approach}
                  </p>
                  <p>
                    <strong className="text-[#17171A]">Results:</strong> {study.results}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div>
            <SectionHeading
              eyebrow="Upcoming"
              title="Core vertical case studies in preparation"
              subtext="Once client-approved reporting is finalized, full campaign breakdowns will be published here."
              className="mb-10"
            />
            <div className="grid gap-6 md:grid-cols-3">
              {page.placeholders.map((item) => {
                const Icon = getIcon(item.icon);
                return (
                  <div
                    key={item.vertical}
                    className="flex h-full flex-col justify-between rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_18px_36px_-16px_rgba(240,122,26,0.22)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#F5ECE1] px-3 py-1 text-xs font-semibold text-[#17171A]">
                        {item.status}
                      </span>
                    </div>
                    <h2 className="mt-6 font-heading text-2xl font-bold text-[#17171A]">
                      {item.vertical}
                    </h2>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DB6410]">
                      Verified write-up pending
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Section>

      {/* 3. DARK INK-950 CTA BAND */}
      <CTABand
        title={page.finalCta.title}
        highlight="CPL"
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </PageTheme>
  );
}
