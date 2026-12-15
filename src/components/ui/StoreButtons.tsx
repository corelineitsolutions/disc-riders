"use client";

import { useState } from "react";
import Link from "next/link";
import { Smartphone, X, Bell, ExternalLink, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

interface StoreButtonsProps {
  variant?: "hero" | "section";
  align?: "left" | "center";
}

export function StoreButtons({
  variant = "hero",
  align = "left",
}: StoreButtonsProps) {
  const [modalPlatform, setModalPlatform] = useState<string | null>(null);

  const { googlePlay, appStore } = siteConfig.stores;
  const hasAnyConfirmed = googlePlay.isConfirmed || appStore.isConfirmed;

  const containerAlign =
    align === "center" ? "justify-center" : "justify-start";

  const handlePendingClick = (platformName: string) => {
    trackEvent("download_cta_click", {
      platform: platformName,
      status: "pending_verification",
      placement: variant,
    });
    setModalPlatform(platformName);
  };

  return (
    <>
      <div className={`flex flex-wrap items-center gap-3 ${containerAlign}`}>
        {googlePlay.isConfirmed ? (
          <a
            href={googlePlay.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("google_play_click", { placement: variant })
            }
            className="group inline-flex items-center gap-3 rounded-xl border border-[#00D4FF]/40 bg-[#111827]/90 px-4 py-2.5 text-left transition-all duration-300 hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 hover:shadow-[0_0_24px_rgba(0,212,255,0.28)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 shrink-0 text-[#00D4FF]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.999.609-1.34zm11.244 11.246l2.847 2.847-10.35 5.915 7.503-8.762zm3.829-3.83l2.491 1.423c.91.52.91 1.834 0 2.354l-2.491 1.423-3.146-3.146 3.146-2.054zM7.35 2.178l10.35 5.915-2.847 2.847L7.35 2.178z" />
            </svg>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                Get it on
              </span>
              <span className="font-heading text-sm font-bold text-white flex items-center gap-1">
                Google Play
                <ExternalLink className="h-3 w-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => handlePendingClick("Google Play")}
            className="group inline-flex items-center gap-3 rounded-xl border border-white/15 bg-[#111827]/80 px-4 py-2.5 text-left transition-all duration-300 hover:border-[#00D4FF]/60 hover:bg-[#111827]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 shrink-0 text-[#00D4FF]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.999.609-1.34zm11.244 11.246l2.847 2.847-10.35 5.915 7.503-8.762zm3.829-3.83l2.491 1.423c.91.52.91 1.834 0 2.354l-2.491 1.423-3.146-3.146 3.146-2.054zM7.35 2.178l10.35 5.915-2.847 2.847L7.35 2.178z" />
            </svg>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                Android Release
              </span>
              <span className="font-heading text-sm font-bold text-white">
                Google Play (Link Pending)
              </span>
            </span>
          </button>
        )}

        {appStore.isConfirmed ? (
          <a
            href={appStore.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("app_store_click", { placement: variant })
            }
            className="group inline-flex items-center gap-3 rounded-xl border border-[#FF6B00]/40 bg-[#111827]/90 px-4 py-2.5 text-left transition-all duration-300 hover:border-[#FF6B00] hover:bg-[#FF6B00]/10 hover:shadow-[0_0_24px_rgba(255,107,0,0.28)]"
          >
            <Smartphone className="h-6 w-6 shrink-0 text-[#FF6B00]" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                Download on the
              </span>
              <span className="font-heading text-sm font-bold text-white flex items-center gap-1">
                App Store
                <ExternalLink className="h-3 w-3 opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => handlePendingClick("App Store")}
            className="group inline-flex items-center gap-3 rounded-xl border border-white/15 bg-[#111827]/80 px-4 py-2.5 text-left transition-all duration-300 hover:border-[#FF6B00]/60 hover:bg-[#111827]"
          >
            <Smartphone className="h-6 w-6 shrink-0 text-[#FF6B00]" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                iOS Availability
              </span>
              <span className="font-heading text-sm font-bold text-white">
                App Store (If Available)
              </span>
            </span>
          </button>
        )}
      </div>

      {!hasAnyConfirmed && (
        <p className="mt-2.5 text-xs text-[#A1A1AA]">
          Official store links activate automatically once verified URLs are configured in{" "}
          <code className="text-[#00D4FF]">src/config/site.ts</code> or environment variables.
        </p>
      )}

      {modalPlatform && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="store-pending-title"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0D1322] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setModalPlatform(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#A1A1AA] hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 text-[#00D4FF] mb-3">
              <Bell className="h-5 w-5" />
              <span className="font-heading text-xs font-semibold uppercase tracking-widest">
                Official Store Verification
              </span>
            </div>
            <h3
              id="store-pending-title"
              className="font-display text-lg font-bold text-white"
            >
              {modalPlatform} Link Pending Configuration
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              We only display verified, live store links for{" "}
              <strong className="text-white">{siteConfig.game.name}</strong>. The
              official {modalPlatform} URL has not yet been published in this
              deployment&apos;s configuration.
            </p>
            <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-[#A1A1AA] flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" />
              <span>
                Need early access, press kit info, or release status from{" "}
                <strong className="text-white">{siteConfig.company.name}</strong>?
                Reach out via our official Contact page.
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalPlatform(null)}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white hover:bg-white/5 transition-colors"
              >
                Close
              </button>
              <Link
                href="/contact"
                onClick={() => setModalPlatform(null)}
                className="rounded-lg bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Contact {siteConfig.company.name}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
