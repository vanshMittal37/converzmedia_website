import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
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
    <div className="bg-white text-[#475569]">
      {/* Dark Navy Hero */}
      <section className="relative overflow-hidden bg-[#071633] py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(135deg, #071633 0%, #1E3A6E 100%)" }}
        />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-300 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-400">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.title, path: "/case-studies" },
              ]}
            />
          </div>

          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
            {page.hero.eyebrow}
          </span>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {page.hero.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            {page.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Cards Section */}
      <Section variant="slate">
        {hasRealStudies ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.caseStudies.map((study) => (
              <article
                key={`${study.vertical}-${study.title}`}
                className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#0B63F6]"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge className="border-[#0B63F6]/30 bg-[#EEF4FF] text-[#0B63F6]">
                    {study.vertical}
                  </Badge>
                  <span className="text-xs text-[#64748B]">{study.date}</span>
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-[#0A1F44]">
                  {study.title}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-6 text-[#475569]">
                  <p>
                    <strong className="text-[#0A1F44]">Challenge:</strong> {study.challenge}
                  </p>
                  <p>
                    <strong className="text-[#0A1F44]">Approach:</strong> {study.approach}
                  </p>
                  <p>
                    <strong className="text-[#0A1F44]">Results:</strong> {study.results}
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
                    className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-[#0B63F6]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0B63F6]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#475569]">
                        {item.status}
                      </span>
                    </div>
                    <h2 className="mt-6 font-heading text-2xl font-bold text-[#0A1F44]">
                      {item.vertical}
                    </h2>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B63F6]">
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

      <CTABand
        title={page.finalCta.title}
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </div>
  );
}
