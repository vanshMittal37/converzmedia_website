import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageTheme } from "@/components/page-theme";
import { AdvertiserInquiryForm } from "@/components/advertiser-inquiry-form";
import { AnimatedReportingChart } from "@/components/home/animated-reporting-chart";
import {
  FloatingGlassCard,
  GradientBlobs,
  MagneticButton,
  ParallaxImage,
  RevealText,
} from "@/components/motion/index";
import {
  AdvertiserBenefitIcon,
  AnimatedFaqList,
  MiniSparkline,
  OnboardingCurtainPath,
  TileEntrance,
  TileHoverCard,
  VerticalMicroIcon,
} from "@/components/motion/tiles";
import { Section, SectionHeading } from "@/components/sections";
import { getAdvertisersPageContent, getAllVerticals, getSiteContent } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";
import { hexToRgba } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const page = getAdvertisersPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/advertisers",
    ogImage: page.seo.ogImage,
  });
}

const ONBOARD_IMAGES = [
  "/media/brand-team.jpg",
  "/media/brand-media-buying.jpg",
  "/media/brand-home-hero.jpg",
  "/media/brand-meeting.jpg",
];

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
    <PageTheme theme={page.theme ?? "advertisers"}>
      {/* 1. FULL-BLEED PHOTO HERO: Deep Navy -> Blue + Amber accents */}
      <section className="relative overflow-hidden bg-[#0B1F3A] pb-20 pt-14 sm:pb-28 sm:pt-20">
        <ParallaxImage
          src="/media/brand-meeting.jpg"
          alt="Executive strategy room representing US CPL advertisers"
          priority
          className="absolute inset-0"
          imageClassName="opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(6,20,46,0.95) 0%, rgba(27,58,99,0.82) 55%, rgba(14,165,169,0.68) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/advertisers" },
              ]}
            />
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0A7E82]/40 bg-[#0A7E82]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#67E8F9] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#0A7E82]" aria-hidden="true" />
                {page.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="Verified, High-Intent"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                highlightClassName="bg-gradient-to-r from-[#67E8F9] via-[#FFFFFF] to-[#38BDF8] text-[#67E8F9]"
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
              <TileEntrance variant="E14" index={0} stagger={0.14}>
                <FloatingGlassCard
                  label="Verified US CPL Leads"
                  sublabel="Filtered to your buyer spec"
                  icon="shield"
                  delay={0}
                />
              </TileEntrance>
              <TileEntrance variant="E14" index={1} stagger={0.14}>
                <FloatingGlassCard
                  label="Real-Time CRM Post"
                  sublabel="API, webhook & ping-post"
                  icon="zap"
                  delay={0.9}
                  className="sm:ml-6"
                />
              </TileEntrance>
              <TileEntrance variant="E14" index={2} stagger={0.14}>
                <FloatingGlassCard
                  label="Sub-ID Transparency"
                  sublabel="Full source-level visibility"
                  icon="check"
                  delay={1.8}
                />
              </TileEntrance>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHITE: Why Advertisers Choose (6 cards): E6 diagonal cascade + H3 rotating border + micro-icons */}
      <Section variant="white">
        <SectionHeading eyebrow={page.benefits.eyebrow} title={page.benefits.title} />
        <div className="mt-12 grid gap-5 md:grid-cols-12">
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
                stagger={0.1}
                className={gridSpan}
              >
                <TileHoverCard
                  hover="H3"
                  accentColor={idx === 0 ? "#0A7E82" : "#0EA5A9"}
                  className="h-full rounded-3xl shadow-sm"
                >
                  <div
                    className={`flex h-full flex-col rounded-[22px] p-7 ${
                      idx === 0 ? "bg-[#ECFEFF]" : "bg-[#F8FAFC]"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        idx === 0 ? "bg-[#0A7E82] text-[#0B1F3A]" : "theme-icon-chip"
                      }`}
                    >
                      <AdvertiserBenefitIcon index={idx} />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#475569]">{item.description}</p>
                  </div>
                </TileHoverCard>
              </TileEntrance>
            );
          })}
        </div>
      </Section>

      {/* 3. SOFT TINTED: Primary 4 larger + Additional 4 compact row */}
      <section className="border-y border-[#0EA5A9]/15 bg-[#ECFEFF] py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={page.whatYouCanBuy.eyebrow}
            title={page.whatYouCanBuy.title}
            subtext={page.whatYouCanBuy.subtitle}
          />

          {/* Primary 4 Verticals — Large 2x2 Flip Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {page.whatYouCanBuy.items
              .filter((item) => verticalMap.get(item.verticalSlug)?.tier === "primary")
              .map((item, idx) => {
                const v = verticalMap.get(item.verticalSlug);
                return (
                  <TileEntrance key={item.verticalSlug} variant="E2" index={idx} stagger={0.08}>
                    <TileHoverCard
                      hover="H6"
                      accentColor="#0EA5A9"
                      className="h-[260px]"
                      backContent={
                        <div className="flex h-full flex-col items-center justify-center text-left">
                          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#67E8F9]">
                            {v?.name ?? item.verticalSlug} Filters
                          </p>
                          <ul className="space-y-1.5 text-sm font-medium text-white">
                            {item.filters.map((f) => (
                              <li key={f} className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA5A9]" aria-hidden="true" />
                                {f}
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={`/verticals/${item.verticalSlug}`}
                            className="mt-5 inline-flex items-center gap-1 rounded-xl bg-[#0A7E82] px-4 py-2 text-xs font-bold text-white"
                          >
                            Get {v?.shortName ?? item.verticalSlug} leads <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      }
                    >
                      <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
                            <VerticalMicroIcon slug={item.verticalSlug} />
                          </span>
                          <span className="rounded-full bg-[#06142E] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#67E8F9]">
                            Primary • {v?.shortName ?? item.verticalSlug}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-heading text-2xl font-extrabold text-[#0B1F3A]">
                            {v?.name ?? item.leadType}
                          </h3>
                          <p className="mt-1 text-sm text-[#475569]">
                            {item.leadType} — {item.filters.length} qualifying filters
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0A7E82]">
                          Hover to see filters →
                        </span>
                      </div>
                    </TileHoverCard>
                  </TileEntrance>
                );
              })}
          </div>

          {/* Additional 4 Verticals — Compact Row */}
          <div className="mt-10">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#475569]">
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
                        className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0EA5A9]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0A7E82]">
                            <VerticalMicroIcon slug={item.verticalSlug} />
                          </span>
                          <span className="text-[11px] font-semibold text-[#64748B]">
                            {v?.model ?? "CPL"}
                          </span>
                        </div>
                        <h4 className="mt-4 font-heading text-base font-bold text-[#0B1F3A] group-hover:text-[#0A7E82]">
                          {v?.name ?? item.verticalSlug}
                        </h4>
                        <p className="mt-1 text-xs text-[#64748B]">{item.leadType}</p>
                      </Link>
                    </TileEntrance>
                  );
                })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHITE: Onboarding in 4 Steps — E13 curtain + drawing path + moving dot + rolling numbers */}
      <Section variant="white">
        <SectionHeading
          eyebrow={page.onboarding.eyebrow}
          title={page.onboarding.title}
          className="mb-14"
        />
        <OnboardingCurtainPath steps={page.onboarding.steps} />
      </Section>

      {/* 5. Split Guarantee Photo Band */}
      <Section variant="slate" size="sm">
        <div className="overflow-hidden rounded-3xl border border-[#CCFBF1] bg-white shadow-xl">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-7">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A7E82] text-[#0B1F3A]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0A7E82]">
                {page.guarantee.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
                {page.guarantee.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-[#475569]">
                {page.guarantee.description}
              </p>
              <ul className="mt-5 space-y-2.5">
                {page.guarantee.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-[#0B1F3A]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0A7E82]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-[260px] lg:col-span-5">
              <Image
                src="/media/brand-call-center.jpg"
                alt="Lead quality validation and returns protection"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(6,20,46,0.45) 0%, rgba(14,165,169,0.35) 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 6. DARK NAVY BAND: Tracking & Reporting with AnimatedReportingChart */}
      <section className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white">
        <GradientBlobs className="opacity-65" />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={page.reporting.eyebrow}
                title={page.reporting.title}
                subtext={page.reporting.subtitle}
                tone="navy"
              />
              <div className="mt-8 space-y-4">
                {page.reporting.bullets.map((bullet, idx) => {
                  const Icon = getIcon(bullet.icon);
                  return (
                    <TileEntrance key={bullet.title} variant="E1" index={idx} stagger={0.12}>
                      <TileHoverCard hover="H4" accentColor="#0A7E82" className="rounded-2xl">
                        <div className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A7E82]/20 text-[#67E8F9]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-heading text-base font-bold text-white">
                              {bullet.title}
                            </h3>
                            <p className="mt-1 text-sm leading-6 text-slate-200">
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
        </div>
      </section>

      {/* 7. GLASS FORM CARD OVER BLURRED BACKGROUND PHOTO (#inquiry) */}
      <section id="inquiry" className="relative scroll-mt-24 overflow-hidden py-20">
        <Image
          src="/media/brand-meeting.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover blur-[2px] scale-105"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(6,20,46,0.88) 0%, rgba(27,58,99,0.82) 55%, rgba(14,165,169,0.78) 100%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={page.inquiryForm.eyebrow}
            title={page.inquiryForm.title}
            subtext={page.inquiryForm.subtitle}
            tone="navy"
            align="center"
          />
          <div className="mt-10 rounded-3xl border border-white/25 bg-white/95 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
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
      </section>

      {/* 8. FAQ */}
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

      {/* 9. FULL-WIDTH PARALLAX CTA BAND */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src="/media/brand-meeting.jpg"
          alt="Launch a US CPL campaign"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(6,20,46,0.94) 0%, rgba(27,58,99,0.84) 60%, rgba(14,165,169,0.78) 100%)",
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
