import type { Metadata } from "next";
import Image from "next/image";
import { Check, XCircle } from "lucide-react";
import { DarkPageHero } from "@/components/dark-page-hero";
import { PageTheme } from "@/components/page-theme";
import { PublisherRegistrationForm } from "@/components/publisher-registration-form";
import {
  PublisherBenefitIcon,
  PublisherCoinPath,
  TileEntrance,
  TileHoverCard,
} from "@/components/motion/tiles";
import { CTABand, FAQAccordion, Section, SectionHeading } from "@/components/sections";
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
    <PageTheme theme="publishers">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/publishers" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Direct CPL & CPI Offers"
        subtitle={page.hero.subtitle}
        imageSrc="/media/publisher-call.webp"
        imageAlt="Affiliate manager speaking with a publisher partner under warm orange light"
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
      />

      {/* 2. CREAM-50: Why Publish With Us (6 white cards: E10 + H10) */}
      <Section variant="white">
        <SectionHeading eyebrow={page.benefits.eyebrow} title={page.benefits.title} />
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {page.benefits.items.map((item, idx) => {
            const span =
              idx === 0
                ? "md:col-span-6 lg:col-span-5"
                : idx === 1
                  ? "md:col-span-6 lg:col-span-4"
                  : idx === 2
                    ? "md:col-span-6 lg:col-span-3"
                    : "md:col-span-6 lg:col-span-4";
            return (
              <TileEntrance
                key={item.title}
                variant="E10"
                index={idx}
                stagger={0.08}
                className={span}
              >
                <TileHoverCard hover="H10" accentColor="#F07A1A" className="h-full rounded-[22px]">
                  <div className="flex h-full flex-col rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:border-[#F07A1A]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                      <PublisherBenefitIcon index={idx} />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#17171A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#5B5650]">{item.description}</p>
                  </div>
                </TileHoverCard>
              </TileEntrance>
            );
          })}
        </div>
      </Section>

      {/* 3. CREAM-100: Split Photo + Dark Accepted / Light Prohibited Cards */}
      <Section variant="slate">
        <SectionHeading
          eyebrow={page.approvedTraffic.eyebrow}
          title={page.approvedTraffic.title}
          align="center"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="relative min-h-[280px] overflow-hidden rounded-[24px] border border-[#232326] shadow-xl lg:col-span-5">
            <Image
              src="/media/team-work.webp"
              alt="Converz Media publisher team reviewing compliant traffic"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/88 via-[#0E0E10]/25 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-heading text-2xl font-extrabold">Clean Traffic First</p>
              <p className="mt-1.5 text-sm text-[#B9B3AC]">
                Pre-approved creatives and sub-ID transparency protect long-term partner payouts.
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[22px] border border-[#232326] bg-[#17171A] p-7 text-white shadow-lg">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 h-44 w-44 rounded-full opacity-30 blur-[70px]"
                style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
              />
              <h3 className="relative font-heading text-lg font-bold text-white">
                {page.approvedTraffic.allowedTitle}
              </h3>
              <ul className="relative mt-4 space-y-2.5">
                {page.approvedTraffic.allowed.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#F5ECE1]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-[#17171A]">
                {page.approvedTraffic.prohibitedTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {page.approvedTraffic.prohibited.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#5B5650]">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. CREAM-50: How It Works Coin Path */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.howItWorks.eyebrow}
          title={page.howItWorks.title}
          className="mb-12"
        />
        <PublisherCoinPath steps={page.howItWorks.steps} />
      </Section>

      {/* 5. CREAM-100: White Rounded Publisher Registration Form (#register) */}
      <Section id="register" variant="slate" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow={page.registerForm.eyebrow}
            title={page.registerForm.title}
            subtext={page.registerForm.subtitle}
            align="center"
          />
          <div className="mt-10 rounded-[24px] border border-[#EFE4D8] bg-white p-6 shadow-[0_20px_48px_-20px_rgba(14,14,16,0.12)] sm:p-10">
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
        </div>
      </Section>

      {/* 6. CREAM-50: FAQ */}
      <Section variant="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faq.items} withJsonLd defaultOpenFirst />
          </div>
        </div>
      </Section>

      {/* 7. DARK INK-950 CTA BAND */}
      <CTABand
        title={page.finalCta.title}
        highlight="US offers?"
        subtitle={page.finalCta.subtitle}
        primaryButton={page.finalCta.primaryButton}
        secondaryButton={page.finalCta.secondaryButton}
      />
    </PageTheme>
  );
}
