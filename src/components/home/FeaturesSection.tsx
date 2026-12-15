"use client";

import {
  Disc3,
  Crosshair,
  ShieldOff,
  Wind,
  BrainCircuit,
  Trophy,
} from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden border-t border-white/5 bg-[#080B14] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-[#7C3AED]/12 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Arena Capabilities"
          title="BUILT FOR BATTLE. DESIGNED FOR CHAMPIONS."
          description="Every mechanic is tuned for responsive competitive action — from high-velocity throws to split-second defensive evasions."
          align="center"
          accent="dual"
        />

        {/* Bespoke Non-Repetitive Bento Architecture */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-6">
          {/* Feature 1 — Wide Spotlight */}
          <Reveal className="md:col-span-4">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-[#00D4FF]/25 bg-gradient-to-br from-[#0F1B33] via-[#111827] to-[#0B1020] p-7 sm:p-8 transition-all duration-300 hover:border-[#00D4FF]/60">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#00D4FF]/25 animate-disc-cw" />
              <div className="relative z-10 flex flex-col justify-between h-full gap-6 sm:flex-row sm:items-center">
                <div className="max-w-lg">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D4FF]/40 bg-[#00D4FF]/15 text-[#00D4FF] group-hover:scale-110 transition-transform">
                    <Disc3 className="h-6 w-6 animate-disc-cw-fast" />
                  </div>
                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold uppercase text-white">
                    Intense Disc Battles
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                    Experience thrilling disc combat where every throw can change
                    the outcome of the battle.
                  </p>
                </div>

                {/* Unique Visual: Dual Opposing Energy Clash Meter */}
                <div className="shrink-0 rounded-2xl border border-white/10 bg-[#080B14]/80 p-4 w-full sm:w-48">
                  <div className="flex items-center justify-between text-[11px] font-heading uppercase tracking-wider mb-2">
                    <span className="text-[#00D4FF]">Blue Disc</span>
                    <span className="text-[#FF6B00]">Orange</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10 flex">
                    <div className="w-1/2 bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] group-hover:w-3/5 transition-all duration-500" />
                    <div className="w-1/2 bg-[#FF6B00] group-hover:w-2/5 transition-all duration-500" />
                  </div>
                  <p className="mt-2 text-[11px] text-[#A1A1AA]">
                    High-stakes momentum shifts
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Feature 2 — Vertical Precision Reticle */}
          <Reveal delay={0.06} className="md:col-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#111827]/75 p-7 transition-all duration-300 hover:border-[#00D4FF]/50 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#00D4FF]">
                  <Crosshair className="h-6 w-6 group-hover:rotate-90 transition-transform duration-500" />
                </div>
                <span className="font-heading text-xs font-semibold uppercase tracking-widest text-[#00D4FF]/80">
                  Trajectory Lock
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold uppercase text-white">
                Precision-Based Gameplay
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                Master your aim, control your throws, and strike with perfect
                timing.
              </p>
            </div>
          </Reveal>

          {/* Feature 3 — Shield Breach Visual */}
          <Reveal delay={0.1} className="md:col-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-[#FF6B00]/25 bg-gradient-to-b from-[#1F1215] to-[#111827] p-7 transition-all duration-300 hover:border-[#FF6B00]/60 hover:-translate-y-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF6B00]/40 bg-[#FF6B00]/15 text-[#FF6B00]">
                <ShieldOff className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold uppercase text-white">
                Destroy Enemy Defenses
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                Break through your opponent&apos;s defenses using accurate and
                strategic attacks.
              </p>
              <div className="mt-5 flex gap-1.5" aria-hidden="true">
                <span className="h-1.5 flex-1 rounded-full bg-[#FF6B00]" />
                <span className="h-1.5 flex-1 rounded-full bg-[#FF6B00]/60" />
                <span className="h-1.5 flex-1 rounded-full bg-white/15 group-hover:bg-[#FF6B00]/30 transition-colors" />
              </div>
            </div>
          </Reveal>

          {/* Feature 4 — Dodge Waveform Visual */}
          <Reveal delay={0.14} className="md:col-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#111827]/75 p-7 transition-all duration-300 hover:border-[#7C3AED]/60 hover:-translate-y-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/15 text-[#A78BFA]">
                <Wind className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold uppercase text-white">
                Dodge Incoming Attacks
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                Stay alert, react quickly, and avoid incoming discs to survive
                the battle.
              </p>
              <svg
                viewBox="0 0 180 28"
                className="mt-5 w-full h-6 opacity-70"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 14 C 32 2, 52 26, 88 14 C 124 2, 144 26, 178 14"
                  stroke="#7C3AED"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </Reveal>

          {/* Feature 5 — Tactical Matrix */}
          <Reveal delay={0.18} className="md:col-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#111827]/75 p-7 transition-all duration-300 hover:border-[#00D4FF]/50 hover:-translate-y-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#00D4FF]">
                <BrainCircuit className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold uppercase text-white">
                Strategic Combat
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                Plan your moves, anticipate attacks, and outsmart your
                opponents.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((cell) => (
                  <div
                    key={cell}
                    className="h-2 rounded bg-white/10 group-hover:bg-[#00D4FF]/35 transition-colors"
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Feature 6 — Full-Width Champion Progression Banner */}
          <Reveal delay={0.22} className="md:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-r from-[#0E182B] via-[#12162A] to-[#1F1215] p-7 sm:p-8 transition-all duration-300 hover:border-[#FF6B00]/50">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="flex items-start gap-5">
                  <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FF6B00]/45 bg-[#FF6B00]/15 text-[#FF6B00] group-hover:scale-105 transition-transform">
                    <Trophy className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white">
                      Master Your Skills
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
                      Improve your accuracy, timing, and reflexes as you become a
                      more powerful disc champion.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end md:self-center">
                  <span className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3.5 py-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
                    Accuracy
                  </span>
                  <span className="rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-3.5 py-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-[#A78BFA]">
                    Timing
                  </span>
                  <span className="rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-3.5 py-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
                    Reflexes
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
