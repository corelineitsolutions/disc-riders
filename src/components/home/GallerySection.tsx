"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X, ImageIcon } from "lucide-react";
import { siteConfig, ScreenshotAsset } from "@/config/site";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function GallerySection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const screenshots = siteConfig.game.screenshots;

  const scrollCarousel = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 360);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((idx) =>
          idx === null ? 0 : (idx + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((idx) =>
          idx === null
            ? 0
            : (idx - 1 + screenshots.length) % screenshots.length
        );
      }
    };
    if (selectedIndex !== null) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, screenshots.length]);

  const activeShot: ScreenshotAsset | null =
    selectedIndex !== null ? screenshots[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-t border-white/5 bg-[#090D18] py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Screenshot Gallery"
            title="INSIDE THE BATTLEFIELD"
            description="Swipe or scroll through official gameplay frames inside precision smartphone mockups. Tap any screen to enlarge."
            align="left"
            accent="dual"
          />

          <div className="flex items-center gap-2.5 self-end">
            <button
              type="button"
              onClick={() => scrollCarousel("left")}
              aria-label="Scroll gallery left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#111827] text-white hover:border-[#00D4FF]/60 hover:text-[#00D4FF] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("right")}
              aria-label="Scroll gallery right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#111827] text-white hover:border-[#00D4FF]/60 hover:text-[#00D4FF] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Swipe / Scroll-Snap Carousel */}
        <Reveal className="mt-12">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "thin" }}
          >
            {screenshots.map((shot, idx) => (
              <div
                key={shot.id}
                className="snap-center shrink-0 w-[250px] sm:w-[272px] group"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Enlarge ${shot.title}`}
                  className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] rounded-[36px]"
                >
                  {/* Smartphone Mockup with Subtle 3D Hover Tilt */}
                  <div className="relative rounded-[36px] border-2 border-white/15 bg-[#0A0F1D] p-2.5 shadow-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#00D4FF]/55 group-hover:shadow-[0_20px_45px_rgba(0,212,255,0.2)]">
                    <div
                      className="mx-auto mb-2 h-1 w-12 rounded-full bg-white/15"
                      aria-hidden="true"
                    />
                    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[26px] border border-white/10 bg-[#060911]">
                      {shot.src ? (
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          fill
                          sizes="272px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-between p-5 text-center bg-gradient-to-b from-[#0D162B] via-[#080B14] to-[#1A1019]">
                          <span className="self-start rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-widest text-[#00D4FF]">
                            Slot 0{idx + 1}
                          </span>
                          <div className="flex flex-col items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] text-[#A1A1AA] group-hover:text-[#00D4FF] transition-colors">
                              <ImageIcon className="h-6 w-6" />
                            </div>
                            <p className="mt-3 font-display text-xs font-bold uppercase tracking-wider text-white">
                              {shot.title}
                            </p>
                            <p className="mt-1.5 text-[11px] leading-relaxed text-[#A1A1AA]">
                              Official Screenshot Placeholder
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#A1A1AA] group-hover:text-white">
                            <Maximize2 className="h-3 w-3" />
                            Tap to inspect
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
                <div className="mt-3 px-1">
                  <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white">
                    {shot.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A1A1AA] line-clamp-2">
                    {shot.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Screenshot Enlargement Lightbox Modal */}
      {activeShot && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#0B101D] p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-base font-bold uppercase text-white"
                >
                  {activeShot.title}
                </h3>
                <p className="text-xs text-[#A1A1AA]">
                  Screenshot {selectedIndex + 1} of {screenshots.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close screenshot preview"
                className="rounded-lg p-1.5 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mx-auto aspect-[9/16] max-h-[65vh] w-auto overflow-hidden rounded-2xl border border-white/10 bg-[#060911]">
              {activeShot.src ? (
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  fill
                  sizes="420px"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <ImageIcon className="h-10 w-10 text-[#00D4FF]" />
                  <p className="mt-3 font-display text-sm font-bold uppercase text-white">
                    {activeShot.title} — Placeholder Slot
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {activeShot.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + screenshots.length) % screenshots.length
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/5"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % screenshots.length)
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/5"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
