import Link from "next/link";
import { Home, LifeBuoy, Disc3 } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#080B14] px-4 py-32 text-center">
      <div
        className="pointer-events-none absolute inset-0 arena-grid opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/3 top-1/3 h-80 w-80 rounded-full bg-[#00D4FF]/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/3 bottom-1/3 h-80 w-80 rounded-full bg-[#FF6B00]/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-lg space-y-6">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#00D4FF]/40 bg-[#0D1322] shadow-[0_0_40px_rgba(0,212,255,0.25)]">
          <Disc3 className="h-12 w-12 text-[#00D4FF] animate-disc-cw" />
        </div>

        <p className="font-heading text-xs font-bold uppercase tracking-[0.28em] text-[#FF6B00]">
          Error 404 &bull; Out of Arena Bounds
        </p>

        <h1 className="font-display text-4xl sm:text-6xl font-black uppercase text-white">
          SECTOR NOT FOUND
        </h1>

        <p className="text-base leading-relaxed text-[#A1A1AA]">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Return to the {siteConfig.game.name} arena or reach our support team.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] px-6 py-3 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:opacity-90 transition-opacity"
          >
            <Home className="h-4 w-4" />
            Back to Arena
          </Link>
          <Link
            href="/support"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/75 px-6 py-3 font-heading text-sm font-bold uppercase tracking-wider text-white hover:border-[#00D4FF]/50 transition-colors"
          >
            <LifeBuoy className="h-4 w-4 text-[#00D4FF]" />
            Game Support
          </Link>
        </div>
      </div>
    </div>
  );
}
