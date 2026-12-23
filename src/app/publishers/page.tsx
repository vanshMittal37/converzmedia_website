import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageTheme } from "@/components/page-theme";
import { PublisherRegistrationForm } from "@/components/publisher-registration-form";
import {
  GradientBlobs,
  MagneticButton,
  ParallaxImage,
  RevealText,
} from "@/components/motion/index";
import {
  PublisherBenefitIcon,
  PublisherCoinPath,
  PublisherStripIcon,
  TileEntrance,
  TileHoverCard,
} from "@/components/motion/tiles";
import { FAQAccordion, Section, SectionHeading } from "@/components/sections";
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

const PUB_IMAGES = [
  "/media/brand-publishers.jpg",
  "/media/brand-quality.jpg",
  "/media/brand-team.jpg",
  "/media/brand-media-buying.jpg",
];

export default function PublishersPage() {
  const site = getSiteContent();
  const page = getPublishersPageContent();
  const verticals = getAllVerticals();
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined;

  return (
    <PageTheme theme={page.theme ?? "publishers"}>
      {/* 1. FULL-BLEED PHOTO HERO: Purple -> Magenta overlay */}
      <section className="relative overflow-hidden bg-[#0B1B3F] pb-20 pt-14 sm:pb-28 sm:pt-20">
        <ParallaxImage
          src="/media/brand-publishers.jpg"
          alt="Performance media buyer studio desk with purple and magenta lighting"
          priority
          className="absolute inset-0"
          imageClassName="opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(147,51,234,0.78) 52%, rgba(219,39,119,0.68) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/publishers" },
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
                highlightPhrase="Direct CPL & CPI Offers"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                highlightClassName="bg-gradient-to-r from-[#E9D5FF] via-[#FFFFFF] to-[#FBCFE8] bg-clip-text text-transparent"
              />

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                {page.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton href={page.hero.primaryButton.href} variant="theme">
                  {page.hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton href={page.hero.secondaryButton.href} variant="outline-light">
                  {page.hero.secondaryButton.label}
                </MagneticButton>
              </div>
            </div>

            {/* 1. Top Strip Cards: E9 border draw + custom micro-icons */}
            <div className="space-y-3 lg:col-span-5">
              {[
                { label: "Evergreen US Verticals", sublabel: "8 active CPL & CPI categories" },
                { label: "Clear Offer Guidelines", sublabel: "No hidden rules or surprises" },
                { label: "Direct Partner Support", sublabel: "Fast approvals & feedback" },
              ].map((item, idx) => (
                <TileEntrance
                  key={item.label}
                  variant="E9"
                  index={idx}
                  stagger={0.14}
                  accentColor="#F472B6"
                  className={idx === 1 ? "sm:ml-6" : ""}
                >
                  <div className="flex items-center gap-3.5 rounded-[22px] border border-white/25 bg-white/12 px-5 py-3.5 text-white shadow-lg backdrop-blur-md">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#9333EA] to-[#DB2777] text-white">
                      <PublisherStripIcon index={idx} />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-bold text-white">{item.label}</p>
                      <p className="text-xs text-slate-200">{item.sublabel}</p>
                    </div>
                  </div>
                </TileEntrance>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHITE: Why Publish With Us (6 cards) — E10 staggered 3D turn + H10 magnetic + micro-icons */}
      <Section variant="white">
        <SectionHeading eyebrow={page.benefits.eyebrow} title={page.benefits.title} />
        <div className="mt-12 grid gap-5 md:grid-cols-12">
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
                stagger={0.12}
                className={span}
              >
                <TileHoverCard hover="H10" accentColor="#9333EA" className="h-full rounded-3xl">
                  <div className="flex h-full flex-col rounded-3xl border border-[#F3E8FF] bg-[#FAF5FF]/65 p-7 shadow-sm transition-shadow hover:shadow-[0_18px_38px_-16px_rgba(147,51,234,0.28)]">
                    <div className="theme-icon-chip flex h-11 w-11 items-center justify-center rounded-xl">
                      <PublisherBenefitIcon index={idx} />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1B3F]">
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

      {/* 3. DARK NAVY BAND: Split Photo + Accepted / Not Accepted */}
      <section className="relative overflow-hidden bg-[#0B1B3F] py-20 text-white">
        <GradientBlobs className="opacity-70" />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={page.approvedTraffic.eyebrow}
            title={page.approvedTraffic.title}
            tone="navy"
            align="center"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/15 shadow-2xl lg:col-span-5">
              <Image
                src="/media/brand-publishers.jpg"
                alt="Compliant traffic guidelines"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(147,51,234,0.3) 0%, rgba(11,27,63,0.88) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-heading text-2xl font-extrabold">Clean Traffic First</p>
                <p className="mt-1.5 text-sm text-slate-200">
                  Pre-approved creatives and sub-ID transparency protect long-term partner payouts.
                </p>
              </div>
            </div>

            <div className="grid gap-5 lg:col-span-7">
              <div className="rounded-2xl border border-[#10B981]/35 bg-white/10 p-7 backdrop-blur-md">
                <h3 className="font-heading text-lg font-bold text-white">
                  {page.approvedTraffic.allowedTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {page.approvedTraffic.allowed.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-100">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-red-400/35 bg-white/10 p-7 backdrop-blur-md">
                <h3 className="font-heading text-lg font-bold text-white">
                  {page.approvedTraffic.prohibitedTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {page.approvedTraffic.prohibited.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-100">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOFT TINTED: How It Works — Horizontal Path w/ E11 + Traveling Coin + Confetti Burst */}
      <Section variant="tinted">
        <SectionHeading
          eyebrow={page.howItWorks.eyebrow}
          title={page.howItWorks.title}
          className="mb-14"
        />
        <PublisherCoinPath steps={page.howItWorks.steps} />
      </Section>

      {/* 5. GLASS FORM CARD OVER BLURRED PHOTO (#register) */}
      <section id="register" className="relative scroll-mt-24 overflow-hidden py-20">
        <Image
          src="/media/brand-publishers.jpg"
          alt=""
          fill
          sizes="100vw"
          className="scale-105 object-cover blur-[2px]"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(11,27,63,0.9) 0%, rgba(147,51,234,0.78) 55%, rgba(219,39,119,0.72) 100%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={page.registerForm.eyebrow}
            title={page.registerForm.title}
            subtext={page.registerForm.subtitle}
            tone="navy"
            align="center"
          />
          <div className="mt-10 rounded-3xl border border-white/25 bg-white/95 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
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
      </section>

      {/* 6. FAQ */}
      <Section variant="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={page.faq.items} withJsonLd />
          </div>
        </div>
      </Section>

      {/* 7. FULL-WIDTH PARALLAX CTA BAND */}
      <section className="relative overflow-hidden py-24 text-center text-white">
        <ParallaxImage
          src="/media/brand-publishers.jpg"
          alt="Join ConverzMedia publisher network"
          className="absolute inset-0"
          imageClassName="opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(147,51,234,0.82) 55%, rgba(219,39,119,0.75) 100%)",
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
            <MagneticButton href={page.finalCta.primaryButton.href} variant="theme">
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
