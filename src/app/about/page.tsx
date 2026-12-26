import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DarkPageHero } from "@/components/dark-page-hero";
import { PageTheme } from "@/components/page-theme";
import {
  AboutHorizontalTimeline,
  PillarMicroIcon,
  TileEntrance,
  TileHoverCard,
} from "@/components/motion/tiles";
import { CTABand, Section, SectionHeading } from "@/components/sections";
import { getAboutPageContent, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getAboutPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/about",
    ogImage: page.seo.ogImage,
  });
}

export default function AboutPage() {
  const site = getSiteContent();
  const page = getAboutPageContent();

  return (
    <PageTheme theme="about">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/about" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="US Advertisers"
        subtitle={page.hero.subtitle}
        imageSrc="/media/about-hero.webp"
        imageAlt="Converz Media reception office with glowing orange logo sign"
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
      />

      {/* 2. CREAM-50: Split Dual-Photo Collage + Story / Mission */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative pb-10 pr-6 sm:pr-12">
              <div className="overflow-hidden rounded-[24px] border border-[#EFE4D8] shadow-xl">
                <Image
                  src="/media/team-work.webp"
                  alt="Converz Media team working in warm modern office"
                  width={680}
                  height={460}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-44 overflow-hidden rounded-2xl border-4 border-[#FBF6F0] shadow-xl sm:w-60">
                <Image
                  src="/media/dashboard.webp"
                  alt="Analytics dashboard tracking campaign performance"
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
              <p key={paragraph.slice(0, 24)} className="text-base leading-7 text-[#5B5650]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. CREAM-100: Four Pillars Dark Bento Grid (E10 + H6 flip animation) */}
      <Section variant="slate">
        <SectionHeading
          eyebrow={page.pillars.eyebrow}
          title={page.pillars.title}
          subtext={page.pillars.subtitle}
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
                stagger={0.1}
                className={span}
              >
                <TileHoverCard
                  hover="H6"
                  accentColor="#F07A1A"
                  className="h-full min-h-[220px] rounded-[22px]"
                  backContent={
                    <div className="max-w-sm space-y-3">
                      <span className="inline-flex rounded-full border border-[#F07A1A]/40 bg-[#F07A1A]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F7A23B]">
                        {pillar.title}
                      </span>
                      <p className="font-heading text-lg font-bold leading-snug text-white">
                        {pillar.backLine ?? pillar.description}
                      </p>
                    </div>
                  }
                >
                  <div className="relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-[22px] border border-[#232326] bg-[#17171A] p-7 text-white shadow-md">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full opacity-25 blur-[70px]"
                      style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
                    />
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                      <PillarMicroIcon index={idx} />
                    </div>
                    <h3 className="relative mt-5 font-heading text-2xl font-extrabold text-white">
                      {pillar.title}
                    </h3>
                    <p className="relative mt-2 max-w-lg text-sm leading-6 text-[#B9B3AC]">
                      {pillar.description}
                    </p>
                    <span className="relative mt-auto pt-4 text-[11px] font-bold uppercase tracking-wider text-[#F7A23B]">
                      Hover to flip →
                    </span>
                  </div>
                </TileHoverCard>
              </TileEntrance>
            );
          })}
        </div>
      </Section>

      {/* 4. CREAM-50: How We Work Horizontal Timeline */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.howWeWork.eyebrow}
          title={page.howWeWork.title}
          subtext={page.howWeWork.subtitle}
          className="mb-12"
        />
        <AboutHorizontalTimeline steps={page.howWeWork.steps} />
      </Section>

      {/* 5. CREAM-100: Dark Feature Card with Orange-Tick Values + Office Image */}
      <Section variant="slate">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] p-8 text-white shadow-xl lg:col-span-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full opacity-35 blur-[85px]"
              style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
            />
            <div className="relative">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F7A23B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                {page.values.eyebrow}
              </p>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white">
                {page.values.title}
              </h2>

              <ul className="mt-8 space-y-5">
                {page.values.items.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#B9B3AC]">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative min-h-[380px] overflow-hidden rounded-[24px] border border-[#232326] shadow-xl lg:col-span-6">
            <Image
              src="/media/home-hero.webp"
              alt="Converz Media team standards and collaboration"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/88 via-[#0E0E10]/20 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-[#232326] bg-[#17171A]/90 p-5 text-white backdrop-blur-md">
              <p className="font-heading text-lg font-extrabold">{site.tagline}</p>
              {site.secondaryTagline && (
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#F7A23B]">
                  {site.secondaryTagline}
                </p>
              )}
              <p className="mt-1.5 text-xs text-[#B9B3AC]">
                Based in Delhi NCR, India — serving US and international advertisers.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Optional Team Section */}
      {page.team.enabled && page.team.members.length > 0 && (
        <Section variant="white">
          <SectionHeading
            eyebrow={page.team.eyebrow}
            title={page.team.title}
            subtext={page.team.subtitle}
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.team.members.map((member, idx) => (
              <div
                key={`${member.name}-${idx}`}
                className="flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-6 shadow-sm"
              >
                <Badge variant="orange" className="mb-4 w-fit">
                  {member.role}
                </Badge>
                <h3 className="font-heading text-lg font-bold text-[#17171A]">{member.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5B5650]">{member.bio}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* 6. DARK INK-950 CTA BAND */}
      <CTABand
        title={page.finalCta.title}
        highlight="US CPL partner?"
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </PageTheme>
  );
}
