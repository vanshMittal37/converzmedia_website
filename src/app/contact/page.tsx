import type { Metadata } from "next";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { FAQAccordion, Reveal, Section, SectionHeading } from "@/components/sections";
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

  const whatsappConfigured = !isTodoValue(site.contact.whatsapp);
  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`
    : "#contact-form";
  const primarySocials = site.social.filter(
    (s) => s.platform === "linkedin" || s.platform === "instagram" || s.platform === "facebook"
  );

  const hasOfficeAddress = !isTodoValue(page.office.addressValue);
  const hasOfficeHours = !isTodoValue(page.office.hoursValue);

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        subtitle={page.hero.subtitle}
        breadcrumbs={[
          { name: site.ui.breadcrumbHome, path: "/" },
          { name: page.hero.eyebrow, path: "/contact" },
        ]}
      />

      {/* Three Contact Cards: Email, WhatsApp, Socials */}
      <Section variant="white" size="sm">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Email Card */}
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1B3F]">
                {page.cards.emailTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[#334155]">{page.directInfo.responseNote}</p>
              <div className="mt-5">
                <Button asChild variant="primary" size="sm" className="w-full">
                  <a href={`mailto:${site.contact.email}`}>{page.cards.emailButton}</a>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* WhatsApp Card */}
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981] text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1B3F]">
                {page.cards.whatsappTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[#334155]">
                {whatsappConfigured ? site.contact.whatsapp : page.cards.whatsappFallback}
              </p>
              <div className="mt-5">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full border-[#10B981] text-[#047857] hover:bg-[#ECFDF5]"
                >
                  <a
                    href={whatsappHref}
                    target={whatsappConfigured ? "_blank" : undefined}
                    rel={whatsappConfigured ? "noopener noreferrer" : undefined}
                  >
                    {page.cards.whatsappButton}
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Socials Card */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1B3F] text-[#38BDF8]">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-[#0B1B3F]">
                {page.cards.socialsTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[#475569]">{page.cards.socialsSubtitle}</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {primarySocials.map((s) => {
                  const placeholder = isTodoValue(s.href);
                  return (
                    <a
                      key={s.label}
                      href={placeholder ? "#contact-form" : s.href}
                      target={placeholder ? undefined : "_blank"}
                      rel={placeholder ? undefined : "noopener noreferrer"}
                      aria-label={s.label}
                      className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-xs font-semibold text-[#0B1B3F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <SocialGlyph platform={s.platform} />
                      <span>{s.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Enquiry Form + Office Details */}
      <Section id="contact-form" variant="slate" className="scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(11,27,63,0.12)] sm:p-10">
              <ContactForm
                content={page.form}
                defaultType={defaultType}
                turnstileSiteKey={turnstileSiteKey}
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8">
              <h2 className="font-heading text-xl font-bold text-[#0B1B3F]">
                {page.directInfo.heading}
              </h2>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      {page.office.addressLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0B1B3F]">
                      {hasOfficeAddress
                        ? page.office.addressValue
                        : "United States (address confirmed upon onboarding)"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      {page.office.hoursLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0B1B3F]">
                      {hasOfficeHours ? page.office.hoursValue : site.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Short FAQ */}
      <Section variant="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading eyebrow={page.faq.eyebrow} title={page.faq.title} />
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <FAQAccordion items={page.faq.items} withJsonLd />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
