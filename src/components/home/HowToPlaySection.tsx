"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Crosshair, Send, ShieldAlert, Crown } from "lucide-react";
import { SectionHeading, Reveal } from "@/components/ui/MotionPrimitives";

const STEPS = [
  {
    number: "01",
    title: "AIM",
    description:
      "Target your opponent and identify weaknesses in their defenses.",
    icon: Crosshair,
    color: "#00D4FF",
    discX: "12%",
    caption: "Lock onto weak points in the opposing defense grid.",
  },
  {
    number: "02",
    title: "THROW",
    description:
      "Launch spinning discs with precision and perfect timing.",
    icon: Send,
    color: "#38BDF8",
    discX: "38%",
    caption: "Release at peak spin velocity for clean trajectory control.",
  },
  {
    number: "03",
    title: "DODGE",
    description:
      "Avoid incoming attacks and protect yourself from enemy strikes.",
    icon: ShieldAlert,
    color: "#7C3AED",
    discX: "65%",
    caption: "Anticipate counter-throws and evade incoming orange discs.",
  },
  {
    number: "04",
    title: "DOMINATE",
    description:
      "Destroy enemy defenses and conquer the battlefield.",
    icon: Crown,
    color: "#FF6B00",
    discX: "88%",
    caption: "Shatter remaining shields and claim arena victory.",
  },
];

export function HowToPlaySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = STEPS[activeIndex];

  return (
    <section
      id="how-to-play"
      className="relative overflow-hidden border-t border-white/5 bg-[#090D18] py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Combat Loop"
          title="MASTER THE ARENA"
          description="Select each stage to trace the spinning disc path from initial aim to total arena domination."
          align="center"
          accent="orange"
        />

        {/* Animated Disc Track Connecting the 4 Steps (Desktop) */}
        <Reveal className="mt-14">
          <div className="relative hidden lg:block mb-10 px-12">
            <div className="relative h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#FF6B00]"
                animate={{
                  width: `${((activeIndex + 1) / STEPS.length) * 100}%`,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  ease: "easeOut",
                }}
              />
            </div>

            {/* Traveling Spinning Disc */}
            <motion.div
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
              animate={{ left: activeStep.discX }}
              transition={{
                type: prefersReducedMotion ? "tween" : "spring",
                stiffness: 180,
                damping: 22,
              }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#080B14] shadow-[0_0_24px_rgba(0,212,255,0.65)]"
                style={{ borderColor: activeStep.color }}
              >
                <div
                  className="h-4 w-4 rounded-full animate-disc-cw-fast border-2 border-dashed"
                  style={{ borderColor: activeStep.color }}
                />
              </div>
            </motion.div>
          </div>

          {/* 4 Interactive Step Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`group text-left rounded-2xl border p-6 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${
                    isActive
                      ? "border-[#00D4FF]/60 bg-[#111827]/95 shadow-[0_0_32px_rgba(0,212,255,0.16)] -translate-y-1"
                      : "border-white/10 bg-[#111827]/50 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-display text-2xl font-black"
                      style={{ color: step.color }}
                    >
                      {step.number}
                    </span>
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                      style={{ color: step.color }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-wider text-white">
                    {step.number} &mdash; {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Tactical Mechanic Summary Bar */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#111827]/60 px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: activeStep.color }}
              />
              <span className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                Step {activeStep.number}: {activeStep.title}
              </span>
            </div>
            <p className="text-sm text-[#A1A1AA]">{activeStep.caption}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
