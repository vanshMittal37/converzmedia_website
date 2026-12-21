"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isTodoValue } from "@/lib/utils";

const STORAGE_KEY = "converzmedia_cookie_consent";
type ConsentValue = "accepted" | "rejected" | null;

export interface CookieConsentConfig {
  title: string;
  description: string;
  acceptLabel: string;
  rejectLabel: string;
  policyLabel: string;
  policyHref: string;
  gtmId: string;
}

export function CookieConsent({ config }: { config: CookieConsentConfig }) {
  const pathname = usePathname();
  const [consent, setConsent] = React.useState<ConsentValue>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "accepted" || saved === "rejected") {
        setConsent(saved);
      }
    } catch {
      // Ignore storage access errors.
    }
    setReady(true);
  }, []);

  function updateConsent(value: "accepted" | "rejected") {
    setConsent(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage access errors.
    }
  }

  const rawGtm = process.env.NEXT_PUBLIC_GTM_ID?.trim() || config.gtmId.trim();
  const gtmConfigured = !isTodoValue(rawGtm) && /^GTM-[A-Z0-9]+$/i.test(rawGtm);

  const rawGa4 = process.env.NEXT_PUBLIC_GA4_ID?.trim() || "";
  const ga4Configured = /^G-[A-Z0-9]+$/i.test(rawGa4);

  const isGoRoute = pathname.startsWith("/go");

  return (
    <>
      {/* Only load GTM & GA4 after explicit non-essential cookie acceptance */}
      {consent === "accepted" && gtmConfigured && (
        <Script id="gtm-loader" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${rawGtm}');`}
        </Script>
      )}

      {consent === "accepted" && ga4Configured && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${rawGa4}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-config" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${rawGa4}');`}
          </Script>
        </>
      )}

      {!isGoRoute && ready && consent === null && (
        <div
          role="dialog"
          aria-label={config.title}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-[#CBD5E1] bg-white/95 p-5 shadow-[0_20px_48px_-14px_rgba(11,27,63,0.22)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
              <Cookie className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-heading text-sm font-bold text-[#0B1B3F]">{config.title}</h2>
                <button
                  type="button"
                  onClick={() => updateConsent("rejected")}
                  aria-label="Dismiss cookie banner"
                  className="rounded-lg p-1 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0B1B3F]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1.5 text-xs leading-5 text-[#475569]">
                {config.description}{" "}
                <Link
                  href={config.policyHref}
                  className="font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8]"
                >
                  {config.policyLabel}
                </Link>
                .
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <Button size="sm" variant="primary" onClick={() => updateConsent("accepted")}>
                  {config.acceptLabel}
                </Button>
                <Button size="sm" variant="outline" onClick={() => updateConsent("rejected")}>
                  {config.rejectLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
