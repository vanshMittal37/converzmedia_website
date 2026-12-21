import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageTheme } from "@/components/page-theme";
import {
  FloatingGlassCard,
  GradientBlobs,
  MagneticButton,
  ParallaxImage,
  RevealText,
  StickyStory,
  TiltCard,
} from "@/components/motion/index";
import { Section, SectionHeading } from "@/components/sections";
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

const PIPELINE_IMAGES = [
  "/media/hero-quality.jpg",
  "/media/hero-services.jpg",
  "/media/team-collab.jpg",
  "/media/hero-home.jpg",
  "/media/hero-advertisers.jpg",
];

export default function QualityCompliancePage() {
  const site = getSiteContent();
  const page = getQualityPageContent();
  const confirmedCommitments = page.commitments.items.filter((item) => item.confirmed);

  return (
    <PageTheme theme={page.theme ?? "quality"}>
      {/* 1. FULL-BLEED PHOTO HERO: Emerald -> Sky overlay */}
      <section className="relative overflow-hidden bg-[#0B1B3F] pb-20 pt-14 sm:pb-28 sm:pt-20">
        <ParallaxImage
          src="/media/hero-quality.jpg"
          alt="Sunlit architectural glass corridor representing lead quality and compliance"
          priority
          className="absolute inset-0"
          imageClassName="opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(5,150,105,0.78) 52%, rgba(14,165,233,0.64) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/quality-compliance" },
              ]}
            />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#34D399]" aria-hidden="true" />
                {page.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="Every Step"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                highlightClassName="bg-gradient-to-r from-[#6EE7B7] via-[#FFFFFF] to-[#7DD3FC] bg-clip-text text-transparent"
              />

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                {page.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton href={page.hero.primaryButton.href} variant="amber">
                  {page.hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton href={page.hero.secondaryButton.href} variant="outline-light">
                  {page.hero.secondaryButton.label}
                </MagneticButton>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <FloatingGlassCard
                label="Consent Captured"
                sublabel="Clear affirmative disclosures"
                icon="shield"
                delay={0}
              />
              <FloatingGlassCard
                label="Dedupe & Geo Match"
                sublabel="Real-time pre-delivery gates"
                icon="check"
                delay={0.8}
                className="sm:ml-6"
              />
              <FloatingGlassCard
                label="Sub-ID Traceability"
                sublabel="Source-level audit visibility"
                icon="zap"
                delay={1.6}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHITE: StickyStory + DrawLine 5-Step Validation Pipeline */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.pipeline.eyebrow}
          title={page.pipeline.title}
          subtext={page.pipeline.subtitle}
          className="mb-14"
        />
        <StickyStory
          steps={page.pipeline.steps.map((s, idx) => ({
            number: s.number,
            title: s.title,
            description: s.description,
            image: PIPELINE_IMAGES[idx % PIPELINE_IMAGES.length] ?? "/media/hero-quality.jpg",
            imageAlt: `${s.title} — Validation pipeline step`,
          }))}
        />
      </Section>

      {/* 3. DARK NAVY BAND: Compliance Commitments (confirmed: true gate preserved) */}
      <section className="relative overflow-hidden bg-[#0B1B3F] py-20 text-white">
        <GradientBlobs className="opacity-70" />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={page.commitments.eyebrow}
            title={page.commitments.title}
            subtext={page.commitments.subtitle}
            tone="navy"
          />

          {confirmedCommitments.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {confirmedCommitments.map((item) => (
                <TiltCard
                  key={item.key}
                  className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/25 text-[#6EE7B7]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-200">{item.description}</p>
                </TiltCard>
              ))}
            </div>
          ) : (
            <div className="mt-10 flex items-start gap-4 rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#10B981]/25 text-[#6EE7B7]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-sm leading-7 text-slate-100 sm:text-base">
                {page.commitments.fallbackMessage}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. SOFT TINTED: Publisher Traffic Standards Bento */}
      <Section variant="tinted">
        <SectionHeading
          eyebrow={page.publisherStandards.eyebrow}
          title={page.publisherStandards.title}
          subtext={page.publisherStandards.subtitle}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.publisherStandards.items.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <TiltCard
                key={item.title}
                className="flex h-full flex-col rounded-3xl border border-[#A7F3D0] bg-white p-7 shadow-sm"
              >
                <div className="theme-icon-chip flex h-11 w-11 items-center justify-center rounded-xl">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1B3F]">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#475569]">{item.description}</p>
              </TiltCard>
            );
          })}
        </div>
      </Section>

      {/* 5. WHITE: Split Photo + Reporting Transparency */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={page.reportingTransparency.eyebrow}
              title={page.reportingTransparency.title}
              subtext={page.reportingTransparency.subtitle}
            />
            <ul className="mt-8 space-y-3.5">
              {page.reportingTransparency.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm font-medium text-[#0B1B3F]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/media/team-collab.jpg"
                alt="Transparent campaign reporting review"
                width={680}
                height={500}
                className="h-[420px] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,150,105,0.16) 0%, rgba(11,27,63,0.78) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-white/15 p-4 text-white backdrop-blur-md">
                <p className="font-heading text-base font-extrabold">Zero Black Boxes</p>
                <p className="mt-1 text-xs text-slate-200">
                  Every lead carries transparent source tags and documented reconciliation steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6. FULL-WIDTH PARALLAX CTA BAND */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src="/media/hero-quality.jpg"
          alt="Discuss US CPL compliance"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(5,150,105,0.82) 55%, rgba(14,165,233,0.76) 100%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl px-4">
          <RevealText
            as="h2"
            text={page.finalCta.title}
            className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          />
          <p className="mt-4 text-base leading-7 text-slate-100 sm:text-lg">
            {page.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={page.finalCta.primaryButton.href} variant="amber">
              {page.finalCta.primaryButton.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            {page.finalCta.secondaryButton && (
              <MagneticButton href={page.finalCta.secondaryButton.href} variant="outline-light">
                {page.finalCta.secondaryButton.label}
              </MagneticButton>
            )}
          </div>
        </div>
      </section>
    </PageTheme>
  );
}
