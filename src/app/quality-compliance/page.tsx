import type { Metadata } from "next";
import { Check, ShieldCheck } from "lucide-react";
import { DarkPageHero } from "@/components/dark-page-hero";
import { PageTheme } from "@/components/page-theme";
import {
  PublisherStandardIcon,
  QualityVerticalPipeline,
  TileEntrance,
  TileHoverCard,
  ZeroBlackBoxTile,
} from "@/components/motion/tiles";
import { CTABand, Section, SectionHeading } from "@/components/sections";
import { getQualityPageContent, getSiteContent } from "@/lib/content";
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
    <PageTheme theme="quality">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/quality-compliance" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Every Step"
        subtitle={page.hero.subtitle}
        imageSrc="/media/quality.webp"
        imageAlt="Analyst reviewing lead validation shield and orange checkmarks"
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
      />

      {/* 2. CREAM-50: Vertical 5-Stage Validation Pipeline */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.pipeline.eyebrow}
          title={page.pipeline.title}
          subtext={page.pipeline.subtitle}
          align="center"
          className="mb-12"
        />
        <QualityVerticalPipeline steps={page.pipeline.steps} />
      </Section>

      {/* 3. CREAM-100: Dark Compliance Commitments Card (preserves confirmed gate) */}
      <Section variant="slate">
        <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] p-8 text-white shadow-xl sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-35 blur-[90px]"
            style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
          />
          <div className="relative">
            <SectionHeading
              eyebrow={page.commitments.eyebrow}
              title={page.commitments.title}
              subtext={page.commitments.subtitle}
              tone="navy"
            />

            {confirmedCommitments.length > 0 ? (
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {confirmedCommitments.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-[20px] border border-[#232326] bg-[#0E0E10]/70 p-6 transition-colors hover:border-[#F07A1A]/50"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#B9B3AC]">{item.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 flex items-start gap-4 rounded-2xl border border-[#232326] bg-[#0E0E10]/70 p-6 sm:p-8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="text-sm leading-7 text-[#F5ECE1] sm:text-base">
                  {page.commitments.fallbackMessage}
                </p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* 4. CREAM-50: Publisher Traffic Standards */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.publisherStandards.eyebrow}
          title={page.publisherStandards.title}
          subtext={page.publisherStandards.subtitle}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.publisherStandards.items.map((item, idx) => (
            <TileEntrance
              key={item.title}
              variant="E12"
              index={idx}
              direction={idx % 2 === 0 ? "left" : "right"}
              stagger={0.1}
            >
              <TileHoverCard hover="H2" accentColor="#F07A1A" className="h-full rounded-[20px]">
                <div className="flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                    <PublisherStandardIcon index={idx} />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#17171A]">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#5B5650]">{item.description}</p>
                </div>
              </TileHoverCard>
            </TileEntrance>
          ))}
        </div>
      </Section>

      {/* 5. CREAM-100: Split Checklist + Zero Black Box Visual */}
      <Section variant="slate">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={page.reportingTransparency.eyebrow}
              title={page.reportingTransparency.title}
              subtext={page.reportingTransparency.subtitle}
            />
            <ul className="mt-8 space-y-3">
              {page.reportingTransparency.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#EFE4D8] bg-white p-4 text-sm font-medium text-[#17171A] shadow-sm"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <ZeroBlackBoxTile
              imageSrc="/media/dashboard.webp"
              imageAlt="Transparent campaign reporting analytics dashboard"
            />
          </div>
        </div>
      </Section>

      {/* 6. DARK INK-950 CTA BAND */}
      <CTABand
        title={page.finalCta.title}
        highlight="compliance"
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </PageTheme>
  );
}
