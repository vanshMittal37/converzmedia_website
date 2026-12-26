import type { Metadata } from "next";
import { getSiteContent } from "@/lib/content";
import type { FaqItem } from "@/lib/schemas";

export function getCanonicalBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/$/, "");
  }
  return getSiteContent().seo.siteUrl.replace(/\/$/, "");
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const site = getSiteContent();
  const baseUrl = getCanonicalBaseUrl();
  const normalizedPath = input.path.startsWith("/") ? input.path : `/${input.path}`;
  const canonicalUrl = `${baseUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const dynamicOgUrl = `${baseUrl}/api/og?title=${encodeURIComponent(input.title)}`;
  const imageUrl =
    input.ogImage && input.ogImage !== "/media/og-default.svg" && input.ogImage !== "/media/og-default.png"
      ? input.ogImage.startsWith("http")
        ? input.ogImage
        : `${baseUrl}${input.ogImage}`
      : dynamicOgUrl;

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: site.seo.locale,
      url: canonicalUrl,
      siteName: site.brandName,
      title: input.title,
      description: input.description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${site.brandName} — ${input.title}`,
        },
      ],
    },
    twitter: {
      card: site.seo.twitterCard,
      title: input.title,
      description: input.description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  const site = getSiteContent();
  const baseUrl = getCanonicalBaseUrl();
  const sameAs = site.social
    .map((item) => item.href)
    .filter((href) => href.startsWith("https://") || href.startsWith("http://"));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brandName,
    description: site.seo.defaultDescription,
    url: baseUrl,
    logo: `${baseUrl}${site.logoIcon ?? "/media/logo-icon-orange.png"}`,
    email: site.contact.email,
    slogan: site.tagline,
    knowsAbout: [
      "US CPL Lead Generation",
      "Auto Insurance Leads",
      "Home Insurance Leads",
      "Loans & Lending Leads",
      "Debt Relief Leads",
      "Mobile App Installs (CPI)",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi NCR",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: site.contact.email,
        contactType: "sales",
        areaServed: ["US", "IN", "Worldwide"],
        availableLanguage: ["English"],
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebsiteJsonLd() {
  const site = getSiteContent();
  const baseUrl = getCanonicalBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.brandName,
    url: baseUrl,
    description: site.seo.defaultDescription,
    inLanguage: "en-US",
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const baseUrl = getCanonicalBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceJsonLd(input: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  const site = getSiteContent();
  const baseUrl = getCanonicalBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: `${baseUrl}${input.path}`,
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    provider: {
      "@type": "Organization",
      name: site.brandName,
      url: baseUrl,
    },
  };
}
