import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
import { getAboutPageContent, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";
import { hexToRgba } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const page = getAboutPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/about",
    ogImage: page.seo.ogImage,
  });
}

const STORY_IMAGES = [
  "/media/team-collab.jpg",
  "/media/hero-about.jpg",
  "/media/hero-services.jpg",
  "/media/hero-advertisers.jpg",
];

export default function AboutPage() {
  const site = getSiteContent();
  const page = getAboutPageContent();

  return (
    <PageTheme theme={page.theme ?? "about"}>
      {/* 1. FULL-BLEED PHOTO HERO: Indigo -> Pink overlay + RevealText + Breadcrumb + Floating Glass Chips */}
      <section className="relative overflow-hidden bg-[#0B1B3F] pb-20 pt-14 sm:pb-28 sm:pt-20">
        <ParallaxImage
          src="/media/hero-about.jpg"
          alt="ConverzMedia strategy team collaborating in a bright studio"
          priority
          className="absolute inset-0"
          imageClassName="opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(79,70,229,0.74) 50%, rgba(236,72,153,0.58) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/about" },
              ]}
            />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#F472B6]" aria-hidden="true" />
                {page.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="US Market"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                highlightClassName="bg-gradient-to-r from-[#C4B5FD] via-[#FFFFFF] to-[#F9A8D4] bg-clip-text text-transparent"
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

            {/* Floating Glass Chips */}
            <div className="space-y-3 lg:col-span-5">
              <FloatingGlassCard
                label="Data + Media + Creative"
                sublabel="Connected acquisition workflow"
                icon="zap"
                delay={0}
              />
              <FloatingGlassCard
                label="US-Focused Partner"
                sublabel="Primary CPL • Secondary CPI"
                icon="check"
                delay={0.8}
                className="sm:ml-6"
              />
              <FloatingGlassCard
                label="Quality Over Volume"
                sublabel="Documented pre-delivery standards"
                icon="shield"
                delay={1.6}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHITE: Overlapping Dual-Photo Collage + Story / Mission */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative pb-12 pr-6 sm:pr-14">
              <div className="overflow-hidden rounded-3xl border border-[#E0E7FF] shadow-2xl">
                <Image
                  src="/media/team-collab.jpg"
                  alt="Digital strategists aligning data, media, and creative"
                  width={680}
                  height={480}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-48 overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:w-64">
                <Image
                  src="/media/hero-contact.jpg"
                  alt="Bright modern ConverzMedia lounge"
                  width={340}
                  height={220}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <SectionHeading eyebrow={page.story.eyebrow} title={page.story.title} />
            {page.story.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-8 text-[#475569]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. DARK NAVY BAND WITH THEME GLOWS: Asymmetric Four Pillars Bento */}
      <section className="relative overflow-hidden bg-[#0B1B3F] py-20 text-white">
        <GradientBlobs className="opacity-70" />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={page.pillars.eyebrow}
            title={page.pillars.title}
            subtext={page.pillars.subtitle}
            tone="navy"
            align="center"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-12">
            {page.pillars.items.map((pillar, idx) => {
              const Icon = getIcon(pillar.icon);
              const span =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                    ? "md:col-span-5"
                    : idx === 2
                      ? "md:col-span-5"
                      : "md:col-span-7";
              return (
                <TiltCard
                  key={pillar.title}
                  glowColor={hexToRgba(pillar.color, 0.28)}
                  className={`rounded-3xl border border-white/15 bg-white/8 p-8 backdrop-blur-md ${span}`}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: hexToRgba(pillar.color, 0.22),
                      color: "#FFFFFF",
                      border: `1px solid ${hexToRgba(pillar.color, 0.5)}`,
                    }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-extrabold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-6 text-slate-200 sm:text-base">
                    {pillar.description}
                  </p>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SOFT TINTED: StickyStory with DrawLine (Understand -> Activate -> Optimize -> Scale) */}
      <Section variant="tinted">
        <SectionHeading
          eyebrow={page.howWeWork.eyebrow}
          title={page.howWeWork.title}
          subtext={page.howWeWork.subtitle}
          className="mb-14"
        />
        <StickyStory
          steps={page.howWeWork.steps.map((s, idx) => ({
            number: s.number,
            title: s.title,
            description: s.description,
            image: STORY_IMAGES[idx % STORY_IMAGES.length] ?? "/media/team-collab.jpg",
            imageAlt: `${s.title} — ConverzMedia workflow`,
          }))}
        />
      </Section>

      {/* 5. WHITE: Split Stacked Values + Editorial Image */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={page.values.eyebrow} title={page.values.title} />
            <div className="mt-8 space-y-4">
              {page.values.items.map((item) => {
                const Icon = getIcon(item.icon);
                return (
                  <div
                    key={item.title}
                    className="card-tilt flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                  >
                    <div className="theme-icon-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#475569]">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/media/hero-advertisers.jpg"
                alt="US partnership standards at ConverzMedia"
                width={680}
                height={520}
                className="h-[460px] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(79,70,229,0.18) 0%, rgba(11,27,63,0.82) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-white/15 p-5 text-white backdrop-blur-md">
                <p className="font-heading text-lg font-extrabold">Drive Traffic. Generate Results.</p>
                <p className="mt-1 text-xs text-slate-200">
                  Built around transparent US CPL acquisition and lasting partner trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Optional Team Section (hidden by flag until client sends photos) */}
      {page.team.enabled && page.team.members.length > 0 && (
        <Section variant="tinted">
          <SectionHeading
            eyebrow={page.team.eyebrow}
            title={page.team.title}
            subtext={page.team.subtitle}
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.team.members.map((member, idx) => (
              <TiltCard
                key={`${member.name}-${idx}`}
                className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6"
              >
                <Badge variant="subtle" className="mb-4 w-fit">
                  {member.role}
                </Badge>
                <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">{member.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{member.bio}</p>
              </TiltCard>
            ))}
          </div>
        </Section>
      )}

      {/* 6. FULL-WIDTH PARALLAX CTA BAND */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src="/media/hero-about.jpg"
          alt="Partner with ConverzMedia"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(79,70,229,0.82) 55%, rgba(236,72,153,0.72) 100%)",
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
