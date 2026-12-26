import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ShieldCheck, Users } from "lucide-react";
import { DarkPageHero } from "@/components/dark-page-hero";
import { PageTheme } from "@/components/page-theme";
import { VerticalLeadFlow } from "@/components/verticals/vertical-lead-flow";
import { CTABand, FAQAccordion, Section, SectionHeading } from "@/components/sections";
import { getAllVerticals, getSiteContent, getVerticalBySlug } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { buildPageMetadata } from "@/lib/seo";

const VERTICAL_HERO_FALLBACKS: Record<string, string> = {
  "auto-insurance": "/media/vertical-auto-insurance.webp",
  "home-insurance": "/media/vertical-home-insurance.webp",
  loans: "/media/vertical-loans.webp",
  "debt-relief": "/media/vertical-debt-relief.webp",
  education: "/media/vertical-education.webp",
  sweepstakes: "/media/vertical-sweepstakes.webp",
  gaming: "/media/vertical-gaming.webp",
  "app-installs": "/media/vertical-app-installs.webp",
};

export function generateStaticParams() {
  return getAllVerticals().map((vertical) => ({ slug: vertical.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);
  if (!vertical) return {};

  return buildPageMetadata({
    title: vertical.seo.title,
    description: vertical.seo.description,
    path: `/verticals/${vertical.slug}`,
    ogImage: vertical.seo.ogImage,
  });
}

export default async function VerticalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = getSiteContent();
  const vertical = getVerticalBySlug(slug);

  if (!vertical) {
    notFound();
  }

  const otherVerticals = getAllVerticals().filter((v) => v.slug !== vertical.slug);

  const publicImgPath = path.join(process.cwd(), "public", vertical.image.src.replace(/^\//, ""));
  const hasRealImage = fs.existsSync(publicImgPath);
  const heroBg = hasRealImage
    ? vertical.image.src
    : VERTICAL_HERO_FALLBACKS[vertical.slug] ?? "/media/vertical-auto-insurance.webp";

  const tierLabel = vertical.tier === "primary" ? "CORE VERTICAL" : "ADDITIONAL VERTICAL";
  const heroTitle = `${vertical.name} Leads`;
  const CHANNEL_IMGS = [
    "/media/channel-social.webp",
    "/media/channel-paid.webp",
    "/media/channel-email.webp",
    "/media/channel-publisher.webp",
  ];

  return (
    <PageTheme theme="verticals">
      {/* 1. HOME-STYLE INK-950 HERO */}
      <DarkPageHero
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: site.ui.backToVerticals, path: "/verticals" },
          { name: vertical.name, path: `/verticals/${vertical.slug}` },
        ]}
        eyebrow={tierLabel}
        title={heroTitle}
        highlightPhrase={vertical.name}
        subtitle={vertical.hero.subtitle}
        imageSrc={heroBg}
        imageAlt={vertical.image.alt}
        primaryButton={{
          label: `Get ${vertical.shortName} Leads`,
          href: `/advertisers?vertical=${vertical.slug}#inquiry`,
        }}
        secondaryButton={{ label: "Talk to Us", href: "/contact" }}
      />

      {/* 2. CREAM-50: Overview Split */}
      <Section variant="white">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Overview" title={vertical.overview.heading} />
            <div className="mt-4 space-y-4">
              {vertical.overview.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-base leading-7 text-[#5B5650]">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] shadow-xl">
              <Image
                src={heroBg}
                alt={vertical.image.alt}
                width={640}
                height={440}
                className="h-72 w-full object-cover sm:h-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/75 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 font-heading text-sm font-bold text-white">
                {vertical.name} • {vertical.model}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. CREAM-100: Lead Types & Data Fields */}
      <Section id="lead-types" variant="slate" className="scroll-mt-24">
        <SectionHeading
          eyebrow="What Leads We Deliver"
          title={`Lead types & qualification fields for ${vertical.shortName}.`}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F07A1A]">
            <h3 className="font-heading text-lg font-bold text-[#17171A]">Lead Types</h3>
            <ul className="mt-4 space-y-3">
              {vertical.leadTypes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#5B5650]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#EFE4D8] bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F07A1A]">
            <h3 className="font-heading text-lg font-bold text-[#17171A]">
              Data Fields Captured
            </h3>
            <ul className="mt-4 space-y-3">
              {vertical.qualificationFields.map((field) => (
                <li key={field} className="flex items-start gap-3 text-sm leading-6 text-[#5B5650]">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                  <span>{field}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 4. CREAM-50: Traffic Sources Dark Image Tiles + Animated Lead Flow */}
      <Section id="lead-flow" variant="white" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Traffic Sources"
          title={`Approved channels driving ${vertical.shortName} demand.`}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {vertical.trafficSources.slice(0, 4).map((src, idx) => (
            <div
              key={src}
              className="group relative flex h-[170px] flex-col justify-end overflow-hidden rounded-[20px] border border-[#232326] bg-[#17171A] p-5 shadow-md"
            >
              <Image
                src={CHANNEL_IMGS[idx % CHANNEL_IMGS.length] ?? "/media/channel-social.webp"}
                alt={src}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/92 via-[#0E0E10]/45 to-[#0E0E10]/15"
              />
              <p className="relative z-10 font-heading text-sm font-bold text-white">{src}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <VerticalLeadFlow name={vertical.name} sources={vertical.trafficSources} />
        </div>
      </Section>

      {/* 5. CREAM-100: Dark Validation Card + Light Buyers Card + Compliance */}
      <Section id="validation" variant="slate" className="scroll-mt-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-[24px] border border-[#232326] bg-[#17171A] p-7 text-white shadow-xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-20 h-52 w-52 rounded-full opacity-35 blur-[80px]"
              style={{ background: "radial-gradient(circle, #F07A1A 0%, transparent 70%)" }}
            />
            <div className="relative flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F07A1A]/15 text-[#F7A23B]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                How We Validate Leads
              </h3>
            </div>
            <ul className="relative mt-5 space-y-3">
              {vertical.validationSteps.map((step) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-6 text-[#F5ECE1]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07A1A] text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#EFE4D8] bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-bold text-[#17171A]">Who It&apos;s For</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {vertical.idealAdvertisers.map((buyer) => (
                <li key={buyer} className="flex items-start gap-3 text-sm leading-6 text-[#5B5650]">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F07A1A]" aria-hidden="true" />
                  <span>{buyer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compliance Notes */}
        <div
          id="compliance"
          className="mt-6 scroll-mt-24 rounded-[22px] border border-[#FDE6D0] bg-white p-7 shadow-sm sm:p-8"
        >
          <h3 className="font-heading text-xl font-bold text-[#17171A]">
            Compliance Notes for {vertical.name}
          </h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {vertical.complianceNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5 text-sm leading-6 text-[#5B5650]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE6D0] text-[#DB6410]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sample Consumer Flow box (Auto Insurance & Loans) */}
        {vertical.prelanderHref && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-[#EFE4D8] bg-[#F5ECE1] p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-lg font-bold text-[#17171A]">
                See a sample consumer flow
              </h3>
              <p className="mt-1 text-sm text-[#5B5650]">
                Walk through an illustrative {vertical.name.toLowerCase()} qualification flow and consent placement.
              </p>
            </div>
            <Link
              href={vertical.prelanderHref}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#F07A1A] bg-transparent px-6 text-sm font-semibold text-[#DB6410] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE6D0]"
            >
              Preview flow
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </Section>

      {/* 6. CREAM-50: FAQ */}
      <Section id="faq" variant="white" className="scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={`${vertical.shortName} questions`} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={vertical.faq} withJsonLd defaultOpenFirst />
          </div>
        </div>
      </Section>

      {/* 7. CREAM-100: Related Verticals (Dark image cards matching Home) */}
      <Section variant="slate">
        <SectionHeading eyebrow="More Verticals" title="Explore Related US Verticals" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {otherVerticals.map((other) => {
            const OtherIcon = getIcon(other.icon);
            const img = VERTICAL_HERO_FALLBACKS[other.slug] ?? "/media/vertical-auto-insurance.webp";
            return (
              <Link
                key={other.slug}
                href={`/verticals/${other.slug}`}
                className="group relative flex h-[200px] flex-col justify-end overflow-hidden rounded-[22px] border border-[#232326] bg-[#17171A] p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F07A1A] hover:shadow-[0_20px_38px_-16px_rgba(240,122,26,0.3)]"
              >
                <Image
                  src={img}
                  alt={other.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/94 via-[#0E0E10]/38 to-transparent"
                />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F07A1A]/20 text-[#F7A23B] backdrop-blur-sm">
                      <OtherIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="truncate font-heading text-sm font-bold text-white">
                      {other.name}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#0E0E10]/60 text-white transition-colors group-hover:border-[#F07A1A] group-hover:bg-[#F07A1A]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 8. DARK INK-950 CTA BAND */}
      <CTABand
        title={`Get ${vertical.name} Leads`}
        highlight={vertical.name}
        subtitle="Share your target US states, qualifying filters, and daily caps—our team responds with a structured plan."
        primaryButton={{
          label: `Get ${vertical.shortName} Leads`,
          href: `/advertisers?vertical=${vertical.slug}#inquiry`,
        }}
        secondaryButton={{ label: "Become a Publisher", href: "/publishers" }}
      />
    </PageTheme>
  );
}
