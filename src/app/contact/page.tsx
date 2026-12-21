import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { PageTheme } from "@/components/page-theme";
import { ContactForm } from "@/components/contact-form";
import {
  FloatingGlassCard,
  GradientBlobs,
  ParallaxImage,
  RevealText,
  TiltCard,
} from "@/components/motion/index";
import { FAQAccordion, Section, SectionHeading } from "@/components/sections";
import { getContactPageContent, getSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { isTodoValue } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const page = getContactPageContent();
  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "/contact",
    ogImage: page.seo.ogImage,
  });
}

type InquiryType = "advertiser" | "publisher" | "compliance" | "general";

function normalizeInquiryType(value: string | string[] | undefined): InquiryType {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "publisher" || raw === "compliance" || raw === "general") {
    return raw;
  }
  return "advertiser";
}

function SocialGlyph({ platform }: { platform?: string }) {
  switch (platform) {
    case "linkedin":
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case "instagram":
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case "facebook":
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
    default:
      return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
  }
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const defaultType = normalizeInquiryType(resolvedParams.type);
  const site = getSiteContent();
  const page = getContactPageContent();
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined;

  const whatsappConfigured =
    site.contact.whatsapp.trim().length > 0 && !isTodoValue(site.contact.whatsapp);
  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`
    : "";
  const primarySocials = site.social.filter((s) => {
    const isMain = s.platform === "linkedin" || s.platform === "instagram" || s.platform === "facebook";
    const href = s.href.trim();
    return isMain && href.length > 0 && !isTodoValue(href) && (href.startsWith("https://") || href.startsWith("http://"));
  });

  const hasOfficeAddress = !isTodoValue(page.office.addressValue);
  const hasOfficeHours = !isTodoValue(page.office.hoursValue);

  return (
    <PageTheme theme={page.theme ?? "contact"}>
      {/* 1. FULL-BLEED PHOTO HERO: Sky -> Violet overlay + Floating Glass Chips */}
      <section className="relative overflow-hidden bg-[#0B1B3F] pb-28 pt-14 sm:pb-32 sm:pt-20">
        <ParallaxImage
          src="/media/hero-contact.jpg"
          alt="Sunlit modern office lounge welcoming ConverzMedia partners"
          priority
          className="absolute inset-0"
          imageClassName="opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(11,27,63,0.92) 0%, rgba(14,165,233,0.74) 52%, rgba(139,92,246,0.68) 100%)",
          }}
        />
        <GradientBlobs />
        <div className="footer-grid-moving pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 [&_a]:text-slate-200 [&_a:hover]:text-white [&_li>span]:text-white [&_svg]:text-slate-300">
            <Breadcrumbs
              items={[
                { name: site.ui.breadcrumbHome, path: "/" },
                { name: page.hero.eyebrow, path: "/contact" },
              ]}
            />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                {page.hero.eyebrow}
              </span>

              <RevealText
                as="h1"
                text={page.hero.title}
                highlightPhrase="Talk"
                className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.06]"
                highlightClassName="bg-gradient-to-r from-[#7DD3FC] via-[#FFFFFF] to-[#C4B5FD] bg-clip-text text-transparent"
              />

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                {page.hero.subtitle}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <FloatingGlassCard
                label={site.contact.email}
                sublabel="Direct partnerships inbox"
                icon="check"
                delay={0}
              />
              <FloatingGlassCard
                label="Smart Routing"
                sublabel="Advertiser, Publisher or Other"
                icon="zap"
                delay={0.8}
                className="sm:ml-6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING 3 CONTACT CARDS (TiltCards) */}
      <section className="relative z-10 -mt-16 pb-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <TiltCard className="flex h-full flex-col rounded-2xl border border-[#BAE6FD] bg-white p-7 shadow-[0_24px_48px_-18px_rgba(14,165,233,0.28)]">
              <div className="theme-gradient-bg flex h-11 w-11 items-center justify-center rounded-xl text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1B3F]">
                {page.cards.emailTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[#475569]">{page.directInfo.responseNote}</p>
              <div className="mt-5">
                <Button asChild variant="primary" size="sm" className="w-full">
                  <a href={`mailto:${site.contact.email}`}>{page.cards.emailButton}</a>
                </Button>
              </div>
            </TiltCard>

            <TiltCard className="flex h-full flex-col rounded-2xl border border-[#A7F3D0] bg-white p-7 shadow-[0_24px_48px_-18px_rgba(16,185,129,0.24)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981] text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1B3F]">
                {page.cards.whatsappTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[#475569]">
                {whatsappConfigured ? site.contact.whatsapp : page.cards.whatsappFallback}
              </p>
                <div className="mt-5">
                  {whatsappConfigured ? (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-[#10B981] text-[#047857] hover:bg-[#ECFDF5]"
                    >
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        {page.cards.whatsappButton}
                      </a>
                    </Button>
                  ) : (
                    <p className="text-xs text-[#64748B]">{page.cards.whatsappFallback}</p>
                  )}
                </div>
            </TiltCard>

            <TiltCard className="flex h-full flex-col rounded-2xl border border-[#DDD6FE] bg-white p-7 shadow-[0_24px_48px_-18px_rgba(139,92,246,0.24)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B5CF6] text-white">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1B3F]">
                {page.cards.socialsTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[#475569]">{page.cards.socialsSubtitle}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {primarySocials.length > 0 ? (
                  primarySocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0B1B3F] transition-colors hover:border-[#8B5CF6] hover:text-[#6D28D9]"
                    >
                      <SocialGlyph platform={s.platform} />
                      <span>{s.label}</span>
                    </a>
                  ))
                ) : (
                  <p className="text-xs text-[#64748B]">
                    Social profile URLs will appear once added in /content/site.json.
                  </p>
                )}
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* 3. GLASS FORM CARD OVER BLURRED PHOTO (#contact-form) */}
      <section id="contact-form" className="relative scroll-mt-24 overflow-hidden py-20">
        <Image
          src="/media/hero-contact.jpg"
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
              "linear-gradient(135deg, rgba(11,27,63,0.9) 0%, rgba(14,165,233,0.72) 55%, rgba(139,92,246,0.76) 100%)",
          }}
        />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/25 bg-white/95 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
                <ContactForm
                  content={page.form}
                  defaultType={defaultType}
                  turnstileSiteKey={turnstileSiteKey}
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-white/25 bg-white/12 p-8 text-white backdrop-blur-xl">
                <h2 className="font-heading text-xl font-bold text-white">
                  {page.directInfo.heading}
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#7DD3FC]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                        {page.office.addressLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {hasOfficeAddress
                          ? page.office.addressValue
                          : "United States (address confirmed upon onboarding)"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#7DD3FC]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                        {page.office.hoursLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {hasOfficeHours ? page.office.hoursValue : site.contact.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHITE: Short FAQ */}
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
    </PageTheme>
  );
}
