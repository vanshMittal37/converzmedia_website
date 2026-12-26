import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CTABand,
  FAQAccordion,
  FeatureCard,
  Reveal,
  Section,
  SectionHeading,
  StepCard,
  VerticalCard,
} from "@/components/sections";
import {
  DrawLine,
  FloatingGlassCard,
  GradientBlobs,
  MagneticButton,
  Marquee,
  ParallaxImage,
  RevealText,
  TiltCard,
} from "@/components/motion/index";
import { getSiteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Design System Styleguide",
  description: "Internal design system preview for ConverzMedia.",
  robots: {
    index: false,
    follow: false,
  },
};

const BRAND_COLORS = [
  { name: "Ink 950", token: "--color-ink-950", hex: "#0E0E10", text: "text-white" },
  { name: "Ink 900", token: "--color-ink-900", hex: "#17171A", text: "text-white" },
  { name: "Ink 800", token: "--color-ink-800", hex: "#232326", text: "text-white" },
  { name: "Orange 500", token: "--color-orange-500", hex: "#F07A1A", text: "text-white" },
  { name: "Orange 600 (Hover)", token: "--color-orange-600", hex: "#DB6410", text: "text-white" },
  { name: "Orange 100", token: "--color-orange-100", hex: "#FDE6D0", text: "text-[#17171A]" },
  { name: "Cream 50 (Page BG)", token: "--color-cream-50", hex: "#FBF6F0", text: "text-[#17171A]" },
  { name: "Cream 100 (Alt)", token: "--color-cream-100", hex: "#F5ECE1", text: "text-[#17171A]" },
  { name: "Surface White", token: "--color-surface-white", hex: "#FFFFFF", text: "text-[#17171A]" },
  { name: "Body Text", token: "--color-body-text", hex: "#5B5650", text: "text-white" },
];

const SAMPLE_FAQS = [
  {
    question: "How does this FAQ accordion work?",
    answer:
      "It wraps Radix Accordion with keyboard navigation, smooth height transitions, and optional FAQPage JSON-LD schema markup.",
  },
  {
    question: "Does it respect prefers-reduced-motion?",
    answer:
      "Yes. All Reveal wrappers and animated CSS gradients gracefully disable motion when the visitor prefers reduced motion.",
  },
];

export default function StyleguidePage() {
  const site = getSiteContent();
  const verticals = site.verticalsSummary ?? [];

  return (
    <>
      <Section variant="slate" size="sm">
        <Badge variant="default" className="mb-4">
          Internal Review • noindex
        </Badge>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#17171A] sm:text-5xl">
          ConverzMedia <span className="text-brand-gradient">Design System</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[#5B5650]">
          Preview of all Tailwind v4 tokens, typography, vertical color accents, buttons,
          section surfaces, cards, accordions, and motion primitives.
        </p>
      </Section>

      {/* Brand & Surface Colors */}
      <Section variant="white">
        <Reveal>
          <SectionHeading
            eyebrow="Color Tokens"
            title="Brand palette & surfaces"
            subtext="Defined inside src/app/globals.css under @theme inline."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {BRAND_COLORS.map((color) => (
              <div
                key={color.name}
                className="overflow-hidden rounded-2xl border border-[#E7DDD1] bg-white shadow-sm"
              >
                <div
                  className={`flex h-20 items-end p-3 font-mono text-xs font-semibold ${color.text}`}
                  style={{ backgroundColor: color.hex }}
                >
                  {color.hex}
                </div>
                <div className="p-3">
                  <p className="font-heading text-sm font-bold text-[#17171A]">{color.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#756E66]">{color.token}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-brand-gradient p-6 text-white shadow-md">
            <p className="font-heading text-lg font-extrabold">
              Reusable Brand Gradient (.bg-brand-gradient)
            </p>
            <p className="mt-1 text-sm text-white/90">
              orange-500 (#F07A1A) → orange-500 (#F07A1A) → orange-500 (#F7A23B)
            </p>
          </div>
        </Reveal>
      </Section>

      {/* 8 Vertical Color Coding */}
      <Section variant="slate">
        <Reveal>
          <SectionHeading
            eyebrow="Vertical Accents"
            title="Color-coded US verticals"
            subtext="Loaded dynamically from /content/site.json and rendered with VerticalCard."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {verticals.map((v) => (
              <VerticalCard
                key={v.slug}
                slug={v.slug}
                name={v.name}
                description={v.shortDescription}
                color={v.color}
                icon={v.icon}
                badge={v.color}
              />
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Typography & Buttons */}
      <Section variant="white">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Typography"
                title="Plus Jakarta Sans + Inter"
                subtext="Loaded via next/font/google with CSS variables."
              />
              <div className="mt-8 space-y-4 rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] p-6">
                <p className="font-heading text-4xl font-extrabold text-[#17171A]">
                  H1 Display Heading
                </p>
                <p className="font-heading text-2xl font-bold text-[#17171A]">
                  H2 Section Heading
                </p>
                <p className="font-heading text-lg font-semibold text-[#232326]">
                  H3 Card Title
                </p>
                <p className="text-base leading-7 text-[#5B5650]">
                  Body copy uses Inter in #5B5650 for comfortable reading contrast against white
                  and slate surfaces.
                </p>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Buttons"
                title="Action variants"
                subtext="Warm orange gradient button reserved for key conversion CTAs (hover #DB6410)."
              />
              <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-[#E7DDD1] bg-[#FBF6F0] p-6">
                <Button variant="primary" size="lg">
                  Primary Button
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="amber" size="lg">
                  Get Quality Leads
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="lg">
                  Secondary
                </Button>
                <Button variant="outline" size="lg">
                  Join as Publisher
                </Button>
                <Button variant="ghost">Ghost</Button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Badge variant="default">Eyebrow Pill</Badge>
                <Badge variant="primary">Primary CPL</Badge>
                <Badge variant="orange">Secondary CPI</Badge>
                <Badge variant="subtle">Subtle Tag</Badge>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* FeatureCard & StepCard */}
      <Section variant="tinted">
        <Reveal>
          <SectionHeading
            eyebrow="Cards"
            title="FeatureCard & StepCard"
            subtext="Shown here inside Section variant='tinted' (#F5ECE1)."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <FeatureCard
              icon="ShieldCheck"
              title="Consent-First Funnels"
              description="Clear user disclosures and affirmative submission steps built directly into every capture flow."
            />
            <FeatureCard
              icon="Filter"
              title="Automated Hygiene"
              description="Deduplication, required-field enforcement, and US geo-matching prior to real-time delivery."
              accentColor="#F07A1A"
            />
            <FeatureCard
              icon="Eye"
              title="Sub-ID Transparency"
              description="Source-level tagging lets buyers evaluate performance and throttle segments cleanly."
              accentColor="#F07A1A"
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StepCard number="01" title="Brief" description="Align target states, fields, and caps." />
            <StepCard number="02" title="Approve" description="Verify disclosures and allowed sources." />
            <StepCard number="03" title="Validate" description="Screen records in real time before posting." />
            <StepCard number="04" title="Optimize" description="Adjust pacing from downstream feedback." />
          </div>
        </Reveal>
      </Section>

      {/* Navy Section Variant & Heading */}
      <Section variant="navy">
        <Reveal>
          <SectionHeading
            eyebrow="Navy Surface"
            title="Section variant='navy'"
            subtext="Used sparingly for high-contrast conversion bands and the global footer."
            tone="navy"
            align="center"
          />
        </Reveal>
      </Section>

      {/* FAQ Accordion */}
      <Section variant="slate">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="FAQAccordion component" />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={SAMPLE_FAQS} withJsonLd={false} />
          </div>
        </div>
      </Section>

      {/* Motion System Demo */}
      <Section variant="white">
        <SectionHeading
          eyebrow="Motion Library"
          title="Interactive motion components"
          subtext="Every component respects prefers-reduced-motion."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-[#17171A] p-8 text-white">
            <GradientBlobs />
            <div className="relative z-10 space-y-5">
              <RevealText
                as="h3"
                text="Word-by-word RevealText with gradient highlight"
                highlightPhrase="gradient highlight"
                className="font-heading text-2xl font-extrabold text-white"
              />
              <div className="flex flex-wrap gap-3">
                <MagneticButton variant="amber">Magnetic Amber</MagneticButton>
                <MagneticButton variant="theme">Magnetic Theme</MagneticButton>
              </div>
              <FloatingGlassCard label="Lead validated ✓" sublabel="FloatingGlassCard" />
            </div>
          </div>

          <TiltCard className="flex flex-col justify-between rounded-3xl border border-[#D8CCC0] bg-[#FBF6F0] p-8 shadow-sm">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#17171A]">
                TiltCard (3D cursor tilt + glow)
              </h3>
              <p className="mt-2 text-sm text-[#5B5650]">
                Move your cursor across this card on desktop to feel the subtle 3D tilt and ambient radial glow.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="h-24 w-6">
                <DrawLine className="h-full w-full" />
              </div>
              <p className="text-xs font-semibold text-[#5B5650]">
                DrawLine SVG path animates smoothly as you scroll through the page.
              </p>
            </div>
          </TiltCard>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl">
          <ParallaxImage
            src="/media/home-hero.webp"
            alt="ParallaxImage demo"
            className="h-60 w-full rounded-3xl"
          />
        </div>

        <div className="mt-8">
          <Marquee
            items={[
              "RevealText",
              "ParallaxImage",
              "MagneticButton",
              "TiltCard",
              "HorizontalScroll",
              "StickyStory",
              "DrawLine",
              "GradientBlobs",
              "ScrollProgress",
              "PageTransition",
            ]}
          />
        </div>
      </Section>

      {/* Branded Media Review Gallery */}
      <Section variant="slate">
        <SectionHeading
          eyebrow="Media Review"
          title="Generated Brand & Vertical Images"
          subtext="Review all newly generated converz MEDIA office photos (9/9 complete) and vertical photography (7/8 complete; only vertical-sweepstakes hit a transient 503 capacity error)."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { src: "/media/home-hero.webp", label: "brand-home-hero.jpg", usage: "Home hero, Final CTA, Verticals index" },
            { src: "/media/home-hero.webp", label: "home-hero.webp", usage: "Home hero (97.5 KB)" },
            { src: "/media/about-hero.webp", label: "about-hero.webp", usage: "About & Contact hero (76.1 KB)" },
            { src: "/media/team-work.webp", label: "team-work.webp", usage: "About team & Publishers (79.7 KB)" },
            { src: "/media/dashboard.webp", label: "dashboard.webp", usage: "Tracking & reporting (54.6 KB)" },
            { src: "/media/media-buying.webp", label: "media-buying.webp", usage: "Services hero & Media Buying (73.3 KB)" },
            { src: "/media/meeting.webp", label: "meeting.webp", usage: "Advertisers hero & strategy meeting (101.6 KB)" },
            { src: "/media/publisher-call.webp", label: "publisher-call.webp", usage: "Publishers hero (56.8 KB)" },
            { src: "/media/quality.webp", label: "quality.webp", usage: "Quality & Compliance hero (64.9 KB)" },
            { src: "/media/channel-social.webp", label: "channel-social.webp", usage: "Social channel tile (44.0 KB)" },
            { src: "/media/channel-paid.webp", label: "channel-paid.webp", usage: "Paid social channel tile (45.6 KB)" },
            { src: "/media/channel-email.webp", label: "channel-email.webp", usage: "Email channel tile (37.4 KB)" },
            { src: "/media/channel-publisher.webp", label: "channel-publisher.webp", usage: "Publisher network tile (65.6 KB)" },
            { src: "/media/vertical-auto-insurance.webp", label: "vertical-auto-insurance.webp", usage: "Auto Insurance vertical (99.7 KB)" },
            { src: "/media/vertical-home-insurance.webp", label: "vertical-home-insurance.webp", usage: "Home Insurance vertical (109.1 KB)" },
            { src: "/media/vertical-loans.webp", label: "vertical-loans.webp", usage: "Loans & Lending vertical (89.7 KB)" },
            { src: "/media/vertical-debt-relief.webp", label: "vertical-debt-relief.webp", usage: "Debt Relief vertical (75.3 KB)" },
            { src: "/media/vertical-education.webp", label: "vertical-education.webp", usage: "Education vertical (84.1 KB)" },
            { src: "/media/vertical-sweepstakes.webp", label: "vertical-sweepstakes.webp", usage: "Sweepstakes vertical (73.8 KB)" },
            { src: "/media/vertical-gaming.webp", label: "vertical-gaming.webp", usage: "Gaming vertical (58.2 KB)" },
            { src: "/media/vertical-app-installs.webp", label: "vertical-app-installs.webp", usage: "Mobile App Installs vertical (40.6 KB)" },
          ].map((item) => (
            <figure
              key={item.label}
              className="overflow-hidden rounded-2xl border border-[#E7DDD1] bg-white shadow-sm"
            >
              <div className="relative aspect-video w-full bg-[#17171A]">
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-mono text-xs font-bold text-[#17171A]">{item.label}</p>
                <p className="mt-1 text-xs text-[#756E66]">{item.usage}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* CTABand */}
      <CTABand
        title="Ready to scale with Quality Leads?"
        highlight="Quality Leads?"
        subtitle="Preview of CTABand with ink-950 surface, soft orange edge glows, orange gradient primary CTA, and white outline secondary button."
        primaryButton={{ label: "Get Quality Leads", href: "/contact?type=advertiser" }}
        secondaryButton={{ label: "Become a Publisher", href: "/contact?type=publisher" }}
      />
    </>
  );
}
