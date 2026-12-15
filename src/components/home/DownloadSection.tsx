"use client";

import Image from "next/image";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { ArrowUpRight, QrCode, Disc3 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AppIcon } from "@/components/brand/AppIcon";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { trackEvent } from "@/lib/analytics";

export function DownloadSection() {
  const { qrTargetUrl, googlePlay, appStore } = siteConfig.stores;
  const primaryActionHref = googlePlay.isConfirmed
    ? googlePlay.url
    : appStore.isConfirmed
    ? appStore.url
    : "/contact";
  const isExternalStore = googlePlay.isConfirmed || appStore.isConfirmed;
  const downloadShot = siteConfig.game.screenshots[2];

  return (
    <section
      id="download"
      className="relative overflow-hidden border-t border-white/5 bg-[#080B14] py-20 sm:py-28"
    >
      {/* Dynamic Arena Glow */}
      <div
        className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#00D4FF]/16 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#FF6B00]/16 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#0F172A]/95 via-[#0B101D]/95 to-[#1A101E]/95 p-7 sm:p-12 lg:p-16 shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
            {/* Subtle Spinning Disc Backdrop */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 opacity-15"
              aria-hidden="true"
            >
              <svg viewBox="0 0 200 200" fill="none" className="h-full w-full animate-disc-cw">
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  stroke="#00D4FF"
                  strokeWidth="2.5"
                  strokeDasharray="24 12"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="64"
                  stroke="#FF6B00"
                  strokeWidth="2.5"
                  strokeDasharray="16 10"
                />
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Conversion Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-4">
                  <AppIcon size={76} />
                  <div>
                    <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#00D4FF]">
                      Official Mobile Release
                    </span>
                    <p className="font-display text-xl font-extrabold text-white">
                      {siteConfig.game.name}
                    </p>
                  </div>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.08] text-white">
                  THE ARENA IS WAITING FOR YOU
                </h2>

                <p className="font-heading text-lg sm:text-xl font-bold text-[#FF6B00]">
                  Do you have what it takes to become the ultimate disc
                  champion?
                </p>

                <p className="max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                  Master your aim, sharpen your reflexes, and dominate the
                  battlefield. Your journey to becoming a disc champion starts
                  now.
                </p>

                <div className="pt-1">
                  {isExternalStore ? (
                    <a
                      href={primaryActionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("download_cta_click", {
                          placement: "download_section_primary",
                        })
                      }
                      className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#FF6B00] px-7 py-4 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(0,212,255,0.35)] hover:scale-[1.02] transition-transform"
                    >
                      DOWNLOAD NOW &amp; ENTER THE ARENA
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      href={primaryActionHref}
                      onClick={() =>
                        trackEvent("download_cta_click", {
                          placement: "download_section_primary_pending",
                        })
                      }
                      className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#FF6B00] px-7 py-4 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(0,212,255,0.35)] hover:scale-[1.02] transition-transform"
                    >
                      DOWNLOAD NOW &amp; ENTER THE ARENA
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>

                <StoreButtons variant="section" align="left" />
              </div>

              {/* Right Mockup + QR Code Column */}
              <div className="lg:col-span-5 flex flex-col items-center gap-6">
                {/* Compact Phone Mockup */}
                <div className="w-[215px] rounded-[32px] border-2 border-white/20 bg-[#080B14] p-2.5 shadow-2xl">
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#060911]">
                    {downloadShot?.src ? (
                      <Image
                        src={downloadShot.src}
                        alt={downloadShot.alt}
                        fill
                        sizes="215px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center bg-gradient-to-b from-[#0D172B] to-[#160F1D]">
                        <Disc3 className="h-10 w-10 text-[#00D4FF] animate-disc-cw" />
                        <p className="mt-3 font-display text-xs font-bold uppercase text-white">
                          {siteConfig.game.name}
                        </p>
                        <p className="mt-1 text-[11px] text-[#A1A1AA]">
                          Mobile Arena Preview Slot
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* QR Code Card */}
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080B14]/85 p-4 backdrop-blur-md">
                  {qrTargetUrl ? (
                    <div className="rounded-xl bg-white p-2">
                      <QRCodeSVG
                        value={qrTargetUrl}
                        size={84}
                        level="M"
                        includeMargin={false}
                      />
                    </div>
                  ) : (
                    <div className="flex h-[100px] w-[100px] flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.03] p-2 text-center">
                      <QrCode className="h-7 w-7 text-[#00D4FF]" />
                      <span className="mt-1 text-[9px] uppercase tracking-wider text-[#A1A1AA]">
                        QR Ready
                      </span>
                    </div>
                  )}
                  <div className="max-w-[190px] text-xs">
                    <p className="font-heading text-sm font-bold uppercase tracking-wide text-white">
                      {qrTargetUrl ? "Scan to Download" : "QR Code Slot"}
                    </p>
                    <p className="mt-1 leading-relaxed text-[#A1A1AA]">
                      {qrTargetUrl
                        ? "Point your phone camera to open the official store listing."
                        : "Automatically renders a live QR code once a verified store URL is set."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
