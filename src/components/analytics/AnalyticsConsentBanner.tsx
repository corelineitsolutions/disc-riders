"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { Shield, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  ConsentState,
  getConsentState,
  hasAnalyticsConfig,
  setConsentState,
} from "@/lib/analytics";

export function AnalyticsConsentBanner() {
  const [consent, setConsent] = useState<ConsentState>("unset");
  const [mounted, setMounted] = useState(false);

  const analyticsConfigured = hasAnalyticsConfig();

  useEffect(() => {
    setMounted(true);
    setConsent(getConsentState());
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    setConsentState(choice);
    setConsent(choice);
  };

  const { ga4Id, gtmId, metaPixelId, googleAdsId } = siteConfig.analytics;
  const activeGtagId = ga4Id || googleAdsId;
  const shouldLoadTrackers =
    mounted && analyticsConfigured && consent === "accepted";

  return (
    <>
      {shouldLoadTrackers && activeGtagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              activeGtagId
            )}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              ${ga4Id ? `gtag('config', '${ga4Id}', { anonymize_ip: true });` : ""}
              ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
            `}
          </Script>
        </>
      )}

      {shouldLoadTrackers && gtmId && (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      )}

      {shouldLoadTrackers && metaPixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* Show consent banner only when analytics IDs are actually configured and user hasn't chosen yet */}
      {mounted && analyticsConfigured && consent === "unset" && (
        <div
          role="region"
          aria-label="Cookie and analytics consent"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-white/15 bg-[#0D1322]/95 p-4 shadow-2xl backdrop-blur-xl sm:p-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Shield
                className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                <p className="font-semibold text-white">
                  Privacy &amp; Analytics Preferences
                </p>
                <p className="mt-1">
                  We use optional analytics cookies only with your consent to
                  measure trailer views and download button clicks. Read our{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#00D4FF] underline hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              aria-label="Decline optional cookies and close"
              className="rounded-lg p-1 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap justify-end gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] hover:bg-white/5 hover:text-white transition-colors"
            >
              Decline Optional
            </button>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="rounded-lg bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] px-4 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Accept Analytics
            </button>
          </div>
        </div>
      )}
    </>
  );
}
