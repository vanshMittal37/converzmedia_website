import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ChromeWrapper } from "@/components/chrome-wrapper";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { CookieConsent } from "@/components/cookie-consent";
import { MotionProvider } from "@/components/motion";
import { ScrollProgress, SmoothScroll } from "@/components/motion/index";
import { JsonLd } from "@/components/json-ld";
import { getSiteContent } from "@/lib/content";
import {
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  getCanonicalBaseUrl,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const site = getSiteContent();
  const baseUrl = getCanonicalBaseUrl();

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: site.seo.defaultTitle,
      template: site.seo.titleTemplate,
    },
    description: site.seo.defaultDescription,
    icons: {
      icon: [
        { url: site.favicon ?? "/favicon.ico", sizes: "any" },
        { url: site.icon96 ?? "/media/icon-96.png", sizes: "96x96", type: "image/png" },
        { url: site.icon192 ?? "/media/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: site.icon512 ?? "/media/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: site.favicon ?? "/favicon.ico",
      apple: [
        {
          url: site.appleTouchIcon ?? "/media/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    openGraph: {
      type: "website",
      locale: site.seo.locale,
      siteName: site.brandName,
      title: site.seo.defaultTitle,
      description: site.seo.defaultDescription,
      images: [site.seo.ogImage],
    },
    twitter: {
      card: site.seo.twitterCard,
      title: site.seo.defaultTitle,
      description: site.seo.defaultDescription,
      images: [site.seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const site = getSiteContent();

  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FBF6F0] text-[#5B5650] antialiased">
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebsiteJsonLd()} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#0E0E10] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {site.ui.skipToContent}
        </a>

        <MotionProvider>
          <ScrollProgress />
          <SmoothScroll>
            <ChromeWrapper>
              <SiteHeader site={site} />
            </ChromeWrapper>
            <main id="main-content" className="flex-1 overflow-x-clip">
              {children}
            </main>
            <ChromeWrapper>
              <SiteFooter site={site} />
            </ChromeWrapper>
          </SmoothScroll>
          {site.whatsappFloating && (
            <FloatingWhatsApp
              whatsapp={site.contact.whatsapp}
              ariaLabel={site.whatsappFloating.ariaLabel}
              prefillText={site.whatsappFloating.prefillText}
            />
          )}
          {site.cookieBanner && <CookieConsent config={site.cookieBanner} />}
        </MotionProvider>
      </body>
    </html>
  );
}
