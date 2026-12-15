"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Volume2, VolumeX, X, Film, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { trackEvent } from "@/lib/analytics";

export function TrailerSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [mutedPreview, setMutedPreview] = useState(true);
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  const hasVideo = Boolean(siteConfig.game.assets.trailerVideoSrc);
  const hasPoster = Boolean(siteConfig.game.assets.trailerPosterSrc);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    if (modalOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const handleOpenTrailer = () => {
    trackEvent("trailer_view", { placement: "trailer_section" });
    setModalOpen(true);
  };

  return (
    <section
      id="gameplay"
      className="relative overflow-hidden border-t border-white/5 bg-[#080B14] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D4FF]/10 blur-[160px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gameplay Showcase"
          title="WITNESS THE ACTION"
          description="Experience the speed, precision, and intensity of the ultimate disc battle."
          align="center"
          accent="blue"
        />

        <Reveal className="mt-12">
          <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#0D1322] shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
            <div className="relative aspect-video w-full overflow-hidden bg-[#060911]">
              {hasVideo ? (
                <>
                  <video
                    ref={previewVideoRef}
                    src={siteConfig.game.assets.trailerVideoSrc}
                    poster={
                      hasPoster ? siteConfig.game.assets.trailerPosterSrc : undefined
                    }
                    autoPlay
                    loop
                    muted={mutedPreview}
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B14]/80 via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => setMutedPreview((m) => !m)}
                    aria-label={
                      mutedPreview
                        ? "Unmute preview audio"
                        : "Mute preview audio"
                    }
                    className="absolute right-4 bottom-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md hover:bg-black/80 transition-colors"
                  >
                    {mutedPreview ? (
                      <>
                        <VolumeX className="h-4 w-4 text-[#A1A1AA]" />
                        Muted Preview
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-4 w-4 text-[#00D4FF]" />
                        Audio On
                      </>
                    )}
                  </button>
                </>
              ) : hasPoster ? (
                <Image
                  src={siteConfig.game.assets.trailerPosterSrc}
                  alt={`${siteConfig.game.name} gameplay trailer thumbnail`}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1100px"
                  className="object-cover"
                />
              ) : (
                /* Dark Arena Trailer Placeholder — Does not fabricate fake gameplay footage */
                <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center arena-grid">
                  <div
                    className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#00D4FF]/20 blur-[90px]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#FF6B00]/20 blur-[90px]"
                    aria-hidden="true"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="h-72 w-72 rounded-full border border-[#00D4FF] animate-disc-cw" />
                  </div>
                </div>
              )}

              {/* Center Play Button Overlay */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
                <button
                  type="button"
                  onClick={handleOpenTrailer}
                  aria-label="Open gameplay trailer player"
                  className="group/play relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#00D4FF]/60 bg-[#0B1120]/80 text-white shadow-[0_0_45px_rgba(0,212,255,0.45)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-white hover:shadow-[0_0_65px_rgba(0,212,255,0.75)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00D4FF]"
                >
                  <span
                    className="absolute inset-0 rounded-full border border-[#00D4FF]/40 animate-ping"
                    aria-hidden="true"
                  />
                  <Play className="h-8 w-8 sm:h-10 sm:w-10 fill-white ml-1" />
                </button>

                <p className="mt-5 font-display text-sm sm:text-base font-bold uppercase tracking-widest text-white">
                  {hasVideo ? "Watch Official Gameplay Trailer" : "Gameplay Trailer Slot"}
                </p>
                {!hasVideo && (
                  <p className="mt-2 max-w-md text-xs sm:text-sm text-[#A1A1AA]">
                    Placeholder player ready for authentic recorded{" "}
                    <strong className="text-white">{siteConfig.game.name}</strong>{" "}
                    gameplay footage. No fictional footage is generated.
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Accessible Video Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trailer-modal-title"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B101D] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <h3
                id="trailer-modal-title"
                className="font-display text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2"
              >
                <Film className="h-4 w-4 text-[#00D4FF]" />
                {siteConfig.game.name} — Gameplay Showcase
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close video modal"
                className="rounded-lg p-1.5 text-[#A1A1AA] hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-[#060911]">
              {hasVideo ? (
                <video
                  src={siteConfig.game.assets.trailerVideoSrc}
                  poster={
                    hasPoster ? siteConfig.game.assets.trailerPosterSrc : undefined
                  }
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <div className="rounded-2xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 p-4 text-[#00D4FF]">
                    <Info className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold uppercase text-white">
                    Official Gameplay Video Pending Upload
                  </h4>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#A1A1AA]">
                    To preserve authentic gameplay mechanics, this showcase only
                    plays real recorded footage. Place your MP4/WebM trailer in{" "}
                    <code className="text-[#00D4FF]">
                      public/assets/video/gameplay-trailer.mp4
                    </code>{" "}
                    and set <code className="text-[#00D4FF]">trailerVideoSrc</code>{" "}
                    in <code className="text-[#00D4FF]">src/config/site.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
