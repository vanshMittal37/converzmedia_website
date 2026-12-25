import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GeometricHero } from "@/components/geometric-hero";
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
      {/* 1. CLEAN ARCH GEOMETRIC HERO (Zero color blur) */}
      <GeometricHero
        variant="arch"
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/publishers" },
        ]}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        highlightPhrase="Direct CPL & CPI Offers"
        subtitle={page.hero.subtitle}
        imageSrc="/media/brand-publishers.jpg"
        imageAlt="Affiliate manager speaking with a publisher partner"
        primaryButton={page.hero.primaryButton}
        secondaryButton={page.hero.secondaryButton}
        chips={[
          { label: "Evergreen Verticals", sublabel: "Active CPL & CPI" },
          { label: "Direct Support", sublabel: "Fast partner approvals" },
        ]}
      />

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
                <TileHoverCard hover="H10" accentColor="#0B63F6" className="h-full rounded-3xl">
                  <div className="flex h-full flex-col rounded-3xl border border-[#DCE9FF] bg-[#EEF4FF]/65 p-7 shadow-sm transition-shadow hover:shadow-[0_18px_38px_-16px_rgba(30,58,110,0.28)]">
                    <div className="theme-icon-chip flex h-11 w-11 items-center justify-center rounded-xl">
                      <PublisherBenefitIcon index={idx} />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#0A1F44]">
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
      <section className="relative overflow-hidden bg-[#0A1F44] py-20 text-white">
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
                    "linear-gradient(180deg, rgba(30,58,110,0.3) 0%, rgba(7,22,51,0.88) 100%)",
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
              <div className="rounded-2xl border border-[#0B63F6]/35 bg-white/10 p-7 backdrop-blur-md">
                <h3 className="font-heading text-lg font-bold text-white">
                  {page.approvedTraffic.allowedTitle}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {page.approvedTraffic.allowed.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-100">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B63F6]" aria-hidden="true" />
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
          className="scale-105 object-cover"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(7,22,51,0.9) 0%, rgba(30,58,110,0.78) 55%, rgba(11,99,246,0.72) 100%)",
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
              "linear-gradient(125deg, rgba(7,22,51,0.92) 0%, rgba(30,58,110,0.82) 55%, rgba(11,99,246,0.75) 100%)",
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
