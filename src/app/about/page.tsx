import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/page-hero";
import {
  CTABand,
  FeatureCard,
  Reveal,
  Section,
  SectionHeading,
  StepCard,
} from "@/components/sections";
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

export default function AboutPage() {
  const site = getSiteContent();
  const page = getAboutPageContent();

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
          { name: page.hero.eyebrow, path: "/about" },
        ]}
      />

      {/* Story / Mission */}
      <Section variant="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={page.story.eyebrow} title={page.story.title} />
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 lg:col-span-7">
            {page.story.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-8 text-[#475569]">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Four Pillars: Data, Media, Creative, Results */}
      <Section variant="slate">
        <Reveal>
          <SectionHeading
            eyebrow={page.pillars.eyebrow}
            title={page.pillars.title}
            subtext={page.pillars.subtitle}
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {page.pillars.items.map((pillar, idx) => {
            const Icon = getIcon(pillar.icon);
            return (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <div
                  className="flex h-full flex-col rounded-2xl border p-6 shadow-[0_8px_24px_-12px_rgba(11,27,63,0.08)] transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderColor: hexToRgba(pillar.color, 0.3),
                  }}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: hexToRgba(pillar.color, 0.14),
                      color: pillar.color,
                    }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-[#0B1B3F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* How We Work Timeline */}
      <Section variant="tinted">
        <Reveal>
          <SectionHeading
            eyebrow={page.howWeWork.eyebrow}
            title={page.howWeWork.title}
            subtext={page.howWeWork.subtitle}
            align="center"
          />
        </Reveal>
        <div className="relative mt-14">
          <div
            className="process-connector-line pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-1 rounded-full opacity-75 lg:block"
            aria-hidden="true"
          />
          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.howWeWork.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.06}>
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

      {/* Values */}
      <Section variant="white">
        <Reveal>
          <SectionHeading
            eyebrow={page.values.eyebrow}
            title={page.values.title}
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {page.values.items.map((item, idx) => (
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

      {/* Optional Team Section (hidden by flag until photos are provided) */}
      {page.team.enabled && page.team.members.length > 0 && (
        <Section variant="slate">
          <Reveal>
            <SectionHeading
              eyebrow={page.team.eyebrow}
              title={page.team.title}
              subtext={page.team.subtitle}
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.team.members.map((member, idx) => (
              <Reveal key={`${member.name}-${idx}`} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <Badge variant="subtle" className="mb-4 w-fit">
                    {member.role}
                  </Badge>
                  <h3 className="font-heading text-lg font-bold text-[#0B1B3F]">{member.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <CTABand
        title={page.finalCta.title}
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </>
  );
}
