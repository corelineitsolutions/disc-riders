"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-game",
    question: "What is the Disc Battle game?",
    answer: `${siteConfig.game.name} is an action-strategy mobile disc battle game developed by ${siteConfig.company.name}. Players enter a competitive arena to throw spinning discs, break opponent defenses, dodge incoming strikes, and win through precision, timing, and strategy.`,
  },
  {
    id: "how-to-play",
    question: "How do I play the game?",
    answer:
      "Gameplay follows four core steps: Aim at weaknesses in your opponent's defenses, Throw spinning discs with accurate timing, Dodge incoming attacks from your opponent, and Dominate the arena by destroying enemy defenses.",
  },
  {
    id: "improve-gameplay",
    question: "How can I improve my gameplay?",
    answer:
      "Focus on anticipating incoming disc trajectories before committing to a throw, look for openings in your opponent's defensive layout, and refine your release timing to maximize accuracy and reaction speed.",
  },
  {
    id: "where-to-download",
    question: "Where can I download the game?",
    answer:
      siteConfig.stores.googlePlay.isConfirmed ||
      siteConfig.stores.appStore.isConfirmed
        ? "Verified store download links are available in the Download section of this website. Only install from official store listings linked directly from this site."
        : "Official store download links will be published in the Download section as soon as the store listings are live and verified. You can contact our team via the Contact Us page for release updates.",
  },
  {
    id: "contact-support",
    question: "How can I contact game support?",
    answer: `You can reach ${siteConfig.company.name} directly via email (${siteConfig.company.supportEmail}), telephone (${siteConfig.company.mobileNumber}), or through our Game Support (/support) and Contact Us (/contact) pages.`,
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative border-t border-white/5 bg-[#090D18] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="FREQUENTLY ASKED QUESTIONS"
          description="Clear answers based strictly on confirmed game mechanics and official support channels."
          align="center"
          accent="blue"
        />

        <Reveal className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#00D4FF]/45 bg-[#111827]/90"
                    : "border-white/10 bg-[#111827]/50 hover:border-white/20"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
                  >
                    <span className="font-heading text-base sm:text-lg font-bold text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#00D4FF] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/5 px-6 pb-5 pt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>

        <div className="mt-10 text-center text-sm text-[#A1A1AA]">
          Still have questions? Visit our{" "}
          <Link
            href="/support"
            className="font-semibold text-[#00D4FF] hover:underline"
          >
            Game Support Center
          </Link>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#FF6B00] hover:underline"
          >
            Contact Us
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
