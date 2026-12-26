import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, CheckCircle2, ShieldCheck } from "lucide-react";
import { DarkPageHero } from "@/components/dark-page-hero";
import { PageTheme } from "@/components/page-theme";
import { AdvertiserInquiryForm } from "@/components/advertiser-inquiry-form";
import { AnimatedReportingChart } from "@/components/home/animated-reporting-chart";
import {
  AdvertiserBenefitIcon,
  AnimatedFaqList,
  MiniSparkline,
  OnboardingCurtainPath,
  TileEntrance,
  TileHoverCard,
  VerticalMicroIcon,
} from "@/components/motion/tiles";
import { CTABand, Section, SectionHeading } from "@/components/sections";
import { getAdvertisersPageContent, getAllVerticals, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const page = getAdvertisersPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/advertisers",
    ogImage: page.seo.ogImage,
  });
}

export default async function AdvertisersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const rawVertical = Array.isArray(resolvedParams.vertical)
    ? resolvedParams.vertical[0]
    : resolvedParams.vertical;
  const site = getSiteContent();
  const page = getAdvertisersPageContent();
  const verticals = getAllVerticals();
  const verticalMap = new Map(verticals.map((v) => [v.slug, v]));
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined;

  return (
    <PageTheme theme="advertisers">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/advertisers" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Verified, High-Intent"
        subtitle={page.hero.subtitle}
        imageSrc="/media/meeting.webp"
        imageAlt="Strategy meeting in a glass conference room with orange Converz Media logo"
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
      />

      {/* 2. CREAM-50: Why Advertisers Choose (6 cards: E6 + H3) */}
      <Section variant="white">
        <SectionHeading eyebrow={page.benefits.eyebrow} title={page.benefits.title} />
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {page.benefits.items.map((item, idx) => {
            const gridSpan =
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
                variant="E6"
                index={idx}
                stagger={0.08}
                className={gridSpan}
              >
                <TileHoverCard hover="H3" accentColor="#F07A1A" className="h-full rounded-[22px]">
                  <div className="flex h-full flex-col rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:border-[#F07A1A]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                      <AdvertiserBenefitIcon index={idx} />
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

      {/* 3. CREAM-100: What You Can Buy (4 Core Flip Cards + 4 Additional Compact Cards) */}
      <Section variant="slate">
        <SectionHeading
          eyebrow={page.whatYouCanBuy.eyebrow}
          title={page.whatYouCanBuy.title}
          subtext={page.whatYouCanBuy.subtitle}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {page.whatYouCanBuy.items
            .filter((item) => verticalMap.get(item.verticalSlug)?.tier === "primary")
            .map((item, idx) => {
              const v = verticalMap.get(item.verticalSlug);
              return (
                <TileEntrance key={item.verticalSlug} variant="E2" index={idx} stagger={0.08}>
                  <TileHoverCard
                    hover="H6"
                    accentColor="#F07A1A"
                    className="h-[250px] rounded-[22px]"
                    backContent={
                      <div className="flex h-full flex-col items-center justify-center text-left">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#F7A23B]">
                          {v?.name ?? item.verticalSlug} Filters
                        </p>
                        <ul className="space-y-1.5 text-sm font-medium text-white">
                          {item.filters.map((f) => (
                            <li key={f} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F07A1A]" aria-hidden="true" />
                              {f}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/verticals/${item.verticalSlug}`}
                          className="mt-5 inline-flex items-center gap-1 rounded-[10px] bg-[#F07A1A] px-4 py-2 text-xs font-bold text-white hover:bg-[#DB6410]"
                        >
                          Get {v?.shortName ?? item.verticalSlug} leads{" "}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    }
                  >
                    <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                          <VerticalMicroIcon slug={item.verticalSlug} />
                        </span>
                        <span className="rounded-full bg-[#0E0E10] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F7A23B]">
                          Core • {v?.shortName ?? item.verticalSlug}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-heading text-2xl font-extrabold text-[#17171A]">
                          {v?.name ?? item.leadType}
                        </h3>
                        <p className="mt-1 text-sm text-[#5B5650]">
                          {item.leadType} — {item.filters.length} qualifying filters
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DB6410]">
                        Hover to see filters →
                      </span>
                    </div>
                  </TileHoverCard>
                </TileEntrance>
              );
            })}
        </div>

        <div className="mt-10">
          <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#5B5650]">
            Additional verticals
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.whatYouCanBuy.items
              .filter((item) => verticalMap.get(item.verticalSlug)?.tier !== "primary")
              .map((item, idx) => {
                const v = verticalMap.get(item.verticalSlug);
                return (
                  <TileEntrance key={item.verticalSlug} variant="E2" index={idx} stagger={0.07}>
                    <Link
                      href={`/verticals/${item.verticalSlug}`}
                      className="group flex h-full flex-col rounded-[20px] border border-[#EFE4D8] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F07A1A]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                          <VerticalMicroIcon slug={item.verticalSlug} />
                        </span>
                        <span className="text-[11px] font-semibold text-[#756E66]">
                          {v?.model ?? "CPL"}
                        </span>
                      </div>
                      <h4 className="mt-4 font-heading text-base font-bold text-[#17171A] group-hover:text-[#DB6410]">
                        {v?.name ?? item.verticalSlug}
                      </h4>
                      <p className="mt-1 text-xs text-[#5B5650]">{item.leadType}</p>
                    </Link>
                  </TileEntrance>
                );
              })}
          </div>
        </div>
      </Section>

      {/* 4. CREAM-50: Onboarding in 4 Steps */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.onboarding.eyebrow}
          title={page.onboarding.title}
          className="mb-12"
        />
        <OnboardingCurtainPath steps={page.onboarding.steps} />
      </Section>

      {/* 5. CREAM-100: Dark Guarantee Feature Card + Crisp Image */}
      <Section variant="slate">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] p-8 text-white shadow-xl sm:p-10 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full opacity-35 blur-[85px]"
              style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
            />
            <div className="relative">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F7A23B]">
                {page.guarantee.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                {page.guarantee.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-[#B9B3AC]">
                {page.guarantee.description}
              </p>
              <ul className="mt-6 space-y-3">
                {page.guarantee.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm font-medium text-white">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-[24px] border border-[#232326] shadow-xl lg:col-span-5">
            <Image
              src="/media/publisher-call.webp"
              alt="Lead quality validation and returns protection"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/50 via-transparent to-transparent"
            />
          </div>
        </div>
      </Section>

      {/* 6. CREAM-50: Tracking & Reporting */}
      <Section variant="white">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={page.reporting.eyebrow}
              title={page.reporting.title}
              subtext={page.reporting.subtitle}
            />
            <div className="mt-8 space-y-4">
              {page.reporting.bullets.map((bullet, idx) => {
                const Icon = getIcon(bullet.icon);
                return (
                  <TileEntrance key={bullet.title} variant="E1" index={idx} stagger={0.1}>
                    <TileHoverCard hover="H4" accentColor="#F07A1A" className="rounded-[20px]">
                      <div className="flex items-start gap-4 rounded-[20px] border border-[#EFE4D8] bg-white p-5 shadow-sm">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-heading text-base font-bold text-[#17171A]">
                            {bullet.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-[#5B5650]">
                            {bullet.description}
                          </p>
                          <MiniSparkline variant={idx} />
                        </div>
                      </div>
                    </TileHoverCard>
                  </TileEntrance>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <AnimatedReportingChart mockup={page.reporting.mockup} />
          </div>
        </div>
      </Section>

      {/* 7. CREAM-100: White Rounded Advertiser Inquiry Form (#inquiry) */}
      <Section id="inquiry" variant="slate" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow={page.inquiryForm.eyebrow}
            title={page.inquiryForm.title}
            subtext={page.inquiryForm.subtitle}
            align="center"
          />
          <div className="mt-10 rounded-[24px] border border-[#EFE4D8] bg-white p-6 shadow-[0_20px_48px_-20px_rgba(14,14,16,0.12)] sm:p-10">
            <AdvertiserInquiryForm
              content={page.inquiryForm}
              verticals={verticals.map((v) => ({
                slug: v.slug,
                name: v.name,
                color: v.color,
              }))}
              initialVerticalSlug={rawVertical}
              turnstileSiteKey={turnstileSiteKey}
            />
          </div>
        </div>
      </Section>

      {/* 8. CREAM-50: FAQ */}
      <Section variant="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <AnimatedFaqList items={page.faq.items} />
          </div>
        </div>
      </Section>

      {/* 9. DARK INK-950 CTA BAND */}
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
