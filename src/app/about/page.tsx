import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GeometricHero } from "@/components/geometric-hero";
import { PageTheme } from "@/components/page-theme";
import {
  FloatingGlassCard,
  GradientBlobs,
  MagneticButton,
  ParallaxImage,
  RevealText,
  TiltCard,
} from "@/components/motion/index";
import {
  AboutHorizontalTimeline,
  PillarMicroIcon,
  TileEntrance,
  TileHoverCard,
  ValueMicroIcon,
} from "@/components/motion/tiles";
import { Section, SectionHeading } from "@/components/sections";
import { getAboutPageContent, getSiteContent } from "@/lib/content";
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
  "/media/brand-team.jpg",
  "/media/brand-reception.jpg",
  "/media/brand-media-buying.jpg",
  "/media/brand-meeting.jpg",
];

export default function AboutPage() {
  const site = getSiteContent();
  const page = getAboutPageContent();

  return (
    <PageTheme theme={page.theme ?? "about"}>
      {/* 1. CLEAN CIRCLE GEOMETRIC HERO (Zero color blur) */}
      <GeometricHero
        variant="circle"
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/about" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="US Advertisers"
        subtitle={page.hero.subtitle}
        imageSrc="/media/brand-reception.jpg"
        imageAlt="Converz Media reception office"
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
        chips={[
          { label: "Data + Media + Creative", sublabel: "Connected workflow" },
          { label: "Quality Over Volume", sublabel: "Validated standards" },
        ]}
      />

      {/* 2. WHITE: Overlapping Dual-Photo Collage + Story / Mission */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative pb-12 pr-6 sm:pr-14">
              <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] shadow-2xl">
                <Image
                  src="/media/brand-team.jpg"
                  alt="Digital strategists aligning data, media, and creative"
                  width={680}
                  height={480}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-48 overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:w-64">
                <Image
                  src="/media/brand-reception.jpg"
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
      <section className="relative overflow-hidden bg-[#0A1F44] py-20 text-white">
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
              const span =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                    ? "md:col-span-5"
                    : idx === 2
                      ? "md:col-span-5"
                      : "md:col-span-7";
              return (
                <TileEntrance
                  key={pillar.title}
                  variant="E10"
                  index={idx}
                  stagger={0.12}
                  className={span}
                >
                  <TileHoverCard
                    hover="H6"
                    accentColor={pillar.color}
                    className="h-full min-h-[240px]"
                    backContent={
                      <div className="max-w-sm space-y-3">
                        <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                          {pillar.title}
                        </span>
                        <p className="font-heading text-lg font-bold leading-snug text-white">
                          {pillar.backLine ?? pillar.description}
                        </p>
                      </div>
                    }
                  >
                    <div className="flex h-full min-h-[240px] flex-col rounded-3xl border border-white/15 bg-white/8 p-8 backdrop-blur-md">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl"
                        style={{
                          backgroundColor: hexToRgba(pillar.color, 0.22),
                          color: "#FFFFFF",
                          border: `1px solid ${hexToRgba(pillar.color, 0.5)}`,
                        }}
                      >
                        <PillarMicroIcon index={idx} />
                      </div>
                      <h3 className="mt-6 font-heading text-2xl font-extrabold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 max-w-lg text-sm leading-6 text-slate-200 sm:text-base">
                        {pillar.description}
                      </p>
                      <span className="mt-auto pt-4 text-[11px] font-bold uppercase tracking-wider text-slate-300/80">
                        Hover to flip →
                      </span>
                    </div>
                  </TileHoverCard>
                </TileEntrance>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SOFT TINTED: Horizontal Timeline w/ E9 border draw & glowing scroll dot */}
      <Section variant="tinted">
        <SectionHeading
          eyebrow={page.howWeWork.eyebrow}
          title={page.howWeWork.title}
          subtext={page.howWeWork.subtitle}
          className="mb-14"
        />
        <AboutHorizontalTimeline steps={page.howWeWork.steps} />
      </Section>

      {/* 5. WHITE: Our Values — E11 grow from centre + H2 spotlight + custom micro-icons */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={page.values.eyebrow} title={page.values.title} />
            <div className="mt-8 space-y-4">
              {page.values.items.map((item, idx) => (
                <TileEntrance
                  key={item.title}
                  variant="E11"
                  index={idx}
                  total={page.values.items.length}
                  stagger={0.12}
                >
                  <TileHoverCard hover="H2" accentColor="#1E3A6E" className="rounded-2xl">
                    <div className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                      <div className="theme-icon-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                        <ValueMicroIcon index={idx} />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[#0A1F44]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[#475569]">{item.description}</p>
                      </div>
                    </div>
                  </TileHoverCard>
                </TileEntrance>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/media/brand-meeting.jpg"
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
                    "linear-gradient(180deg, rgba(30,58,110,0.18) 0%, rgba(7,22,51,0.82) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-white/15 p-5 text-white backdrop-blur-md">
                <p className="font-heading text-lg font-extrabold">{site.tagline}</p>
                {site.secondaryTagline && (
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                    {site.secondaryTagline}
                  </p>
                )}
                <p className="mt-1.5 text-xs text-slate-200">
                  Based in Delhi NCR, India — serving US and international advertisers.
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
                <h3 className="font-heading text-lg font-bold text-[#0A1F44]">{member.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{member.bio}</p>
              </TiltCard>
            ))}
          </div>
        </Section>
      )}

      {/* 6. FULL-WIDTH PARALLAX CTA BAND */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src="/media/brand-reception.jpg"
          alt="Partner with ConverzMedia"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(7,22,51,0.92) 0%, rgba(30,58,110,0.82) 55%, rgba(11,99,246,0.72) 100%)",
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
