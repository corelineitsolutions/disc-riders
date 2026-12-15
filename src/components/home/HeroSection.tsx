"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Play, ArrowDownRight, Disc3, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SpinningDisc3D } from "@/components/visuals/SpinningDisc3D";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { trackEvent } from "@/lib/analytics";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const heroScreenshot = siteConfig.game.screenshots[0];

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-24"
    >
      {/* Cinematic Arena Background Layers */}
      <div className="pointer-events-none absolute inset-0 bg-[#080B14]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 arena-grid opacity-55" aria-hidden="true" />

      {/* Dual Opposing Arena Energy Glows */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[460px] w-[460px] rounded-full bg-[#00D4FF]/18 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-1/4 h-[460px] w-[460px] rounded-full bg-[#FF6B00]/18 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/14 blur-[140px]"
        aria-hidden="true"
      />

      {/* Interactive 3D Spinning Disc Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-75">
        <SpinningDisc3D />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#00D4FF]/35 bg-[#0D1628]/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]" />
              <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#00D4FF]">
                {siteConfig.game.name} &bull; Competitive Disc Combat
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-black uppercase tracking-tight leading-[1.06] text-white"
            >
              ENTER THE{" "}
              <span className="bg-gradient-to-r from-[#00D4FF] via-white to-[#FF6B00] bg-clip-text text-transparent">
                ULTIMATE DISC
              </span>{" "}
              BATTLE ARENA
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-[0.18em] text-[#00D4FF]"
            >
              Aim. Strike. Dodge. Dominate.
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]"
            >
              Unleash powerful spinning discs, break through enemy defenses,
              master your timing, and conquer the battlefield. Every throw counts.
              Every move matters.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="#download"
                onClick={() =>
                  trackEvent("download_cta_click", { placement: "hero_primary" })
                }
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#FF6B00] px-7 py-4 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(0,212,255,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_44px_rgba(0,212,255,0.55)]"
              >
                <span>Download Now</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="#gameplay"
                onClick={() =>
                  trackEvent("trailer_view", { placement: "hero_secondary" })
                }
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-[#111827]/75 px-6 py-4 font-heading text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/10"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF6B00]/20 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white transition-colors">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
                Watch Gameplay
              </Link>
            </motion.div>

            {/* Store Availability Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-2"
            >
              <StoreButtons variant="hero" align="left" />
            </motion.div>
          </div>

          {/* Right Column — Mobile Phone Mockup */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative">
              {/* Opposing Energy Trails Behind Phone */}
              <div
                className="pointer-events-none absolute -left-10 top-10 h-44 w-44 rounded-full border-2 border-[#00D4FF]/40 shadow-[0_0_50px_rgba(0,212,255,0.3)] animate-disc-cw"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-10 bottom-12 h-40 w-40 rounded-full border-2 border-[#FF6B00]/40 shadow-[0_0_50px_rgba(255,107,0,0.3)] animate-disc-ccw"
                aria-hidden="true"
              />

              {/* Smartphone Hardware Frame */}
              <div className="relative mx-auto w-[270px] sm:w-[300px] rounded-[42px] border-[3px] border-white/20 bg-[#0A0F1D] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(0,212,255,0.16)]">
                {/* Speaker Notch */}
                <div
                  className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-white/15"
                  aria-hidden="true"
                />

                {/* Screen Viewport (9:18.5 mobile ratio) */}
                <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[30px] border border-white/10 bg-[#060911]">
                  {heroScreenshot?.src ? (
                    <Image
                      src={heroScreenshot.src}
                      alt={heroScreenshot.alt}
                      fill
                      sizes="300px"
                      priority
                      className="object-cover"
                    />
                  ) : (
                    /* Clearly identified non-misleading gameplay mockup placeholder */
                    <div className="flex h-full w-full flex-col justify-between p-5 text-center bg-gradient-to-b from-[#0C172D] via-[#080B14] to-[#1A1018]">
                      <div className="flex items-center justify-between text-[10px] font-heading uppercase tracking-widest text-[#A1A1AA]">
                        <span className="flex items-center gap-1 text-[#00D4FF]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                          Player Side
                        </span>
                        <span className="flex items-center gap-1 text-[#FF6B00]">
                          Opponent
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" />
                        </span>
                      </div>

                      <div className="relative my-auto flex flex-col items-center justify-center py-6">
                        <div className="relative flex h-36 w-36 items-center justify-center">
                          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00D4FF]/50 animate-disc-cw" />
                          <div className="absolute inset-4 rounded-full border-2 border-[#FF6B00]/50 animate-disc-ccw" />
                          <Disc3 className="h-12 w-12 text-white/90" />
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-heading font-semibold uppercase tracking-widest text-[#00D4FF]">
                          <ShieldAlert className="h-3 w-3" />
                          Gameplay Screen Slot
                        </span>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                          Replace with official{" "}
                          <strong className="text-white">
                            {siteConfig.game.name}
                          </strong>{" "}
                          capture in{" "}
                          <code className="text-[#00D4FF]">src/config/site.ts</code>
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] text-[#A1A1AA]">
                        Preserves original game UI &amp; controls when asset is supplied
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
