"use client";

import Image from "next/image";
import { Crosshair, Shield, Zap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const SKILL_PILLARS = [
  {
    icon: Crosshair,
    label: "Calculated Precision",
    detail: "Line up bank shots, ricochet angles, and high-speed strikes.",
    accent: "text-[#00D4FF] border-[#00D4FF]/30 bg-[#00D4FF]/10",
  },
  {
    icon: Shield,
    label: "Defense Destruction",
    detail: "Break through opponent barriers with timed, strategic throws.",
    accent: "text-[#7C3AED] border-[#7C3AED]/30 bg-[#7C3AED]/10",
  },
  {
    icon: Zap,
    label: "Split-Second Reflexes",
    detail: "Read incoming disc trajectories and evade counterattacks.",
    accent: "text-[#FF6B00] border-[#FF6B00]/30 bg-[#FF6B00]/10",
  },
];

export function AboutSection() {
  const aboutShot = siteConfig.game.screenshots[1];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/5 bg-[#090D18] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#00D4FF]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric Left Visual Arena Composition */}
          <Reveal direction="right" className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              {/* Outer Disc Ring */}
              <div
                className="pointer-events-none absolute -inset-6 rounded-full border border-[#00D4FF]/20 animate-disc-cw"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -inset-12 rounded-full border border-dashed border-[#FF6B00]/15 animate-disc-ccw"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#111827]/75 p-4 shadow-2xl backdrop-blur-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080B14]">
                  {aboutShot?.src ? (
                    <Image
                      src={aboutShot.src}
                      alt={aboutShot.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-between p-6 text-center bg-gradient-to-br from-[#0A1428] via-[#080B14] to-[#1A1119]">
                      <div className="flex w-full items-center justify-between text-[11px] font-heading uppercase tracking-widest text-[#A1A1AA]">
                        <span>Arena Schematic</span>
                        <span className="text-[#00D4FF]">Blue vs Orange</span>
                      </div>

                      {/* Dual-Disc Tactical Diagram */}
                      <div className="relative my-6 flex h-52 w-52 items-center justify-center">
                        <svg
                          viewBox="0 0 220 220"
                          className="h-full w-full"
                          fill="none"
                          aria-hidden="true"
                        >
                          <line
                            x1="35"
                            y1="175"
                            x2="185"
                            y2="45"
                            stroke="url(#clashLine)"
                            strokeWidth="2"
                            strokeDasharray="6 6"
                          />
                          <circle
                            cx="52"
                            cy="160"
                            r="26"
                            stroke="#00D4FF"
                            strokeWidth="3"
                            fill="#00D4FF"
                            fillOpacity="0.12"
                          />
                          <circle cx="52" cy="160" r="8" fill="#00D4FF" />
                          <circle
                            cx="168"
                            cy="60"
                            r="26"
                            stroke="#FF6B00"
                            strokeWidth="3"
                            fill="#FF6B00"
                            fillOpacity="0.12"
                          />
                          <circle cx="168" cy="60" r="8" fill="#FF6B00" />
                          <defs>
                            <linearGradient
                              id="clashLine"
                              x1="35"
                              y1="175"
                              x2="185"
                              y2="45"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop stopColor="#00D4FF" />
                              <stop offset="1" stopColor="#FF6B00" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>

                      <div className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-[#A1A1AA]">
                        Official Screenshot Placeholder — Drop asset in{" "}
                        <code className="text-[#00D4FF]">public/assets/</code>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <SectionHeading
              eyebrow="About The Game"
              title="NOT JUST A GAME. A BATTLE OF SKILL."
              description="Step into an action-packed arena where precision meets strategy. Launch spinning discs, destroy enemy defenses, dodge incoming attacks, and outsmart your opponents. Master every move and prove that you have what it takes to become the ultimate disc champion."
              align="left"
              accent="blue"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SKILL_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.label} delay={idx * 0.08}>
                    <div className="h-full rounded-2xl border border-white/10 bg-[#111827]/65 p-5 transition-all duration-300 hover:border-white/25 hover:-translate-y-1">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-heading text-base font-bold uppercase tracking-wide text-white">
                        {pillar.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {pillar.detail}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
