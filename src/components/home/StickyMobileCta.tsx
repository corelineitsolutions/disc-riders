"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/15 bg-[#080B14]/92 px-4 py-3 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-xs font-bold uppercase text-white">
            {siteConfig.game.name}
          </p>
          <p className="truncate text-[11px] text-[#A1A1AA]">
            Aim. Strike. Dodge. Dominate.
          </p>
        </div>
        <Link
          href="#download"
          onClick={() =>
            trackEvent("download_cta_click", { placement: "sticky_mobile" })
          }
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#FF6B00] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(0,212,255,0.3)]"
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </Link>
      </div>
    </div>
  );
}
