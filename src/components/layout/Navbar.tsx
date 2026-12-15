"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { GameLogo } from "@/components/brand/GameLogo";

const NAV_LINKS: Array<{ label: string; href: string; openFile?: boolean }> = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "Gameplay", href: "/#gameplay" },
  { label: "Gallery", href: "/#gallery" },
  { label: "FAQ", href: "/#faq" },
  { label: "Ads", href: "/app-ads.txt", openFile: true },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#080B14]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Go to home page"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] rounded-lg"
          >
            <GameLogo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) =>
              item.openFile ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative font-heading text-sm font-semibold uppercase tracking-wider text-[#A1A1AA] transition-colors hover:text-white py-1 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#00D4FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative font-heading text-sm font-semibold uppercase tracking-wider text-[#A1A1AA] transition-colors hover:text-white py-1 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#00D4FF] to-[#FF6B00] transition-all duration-300 group-hover:w-full" />
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/#download"
              className="group relative hidden sm:inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#FF6B00] p-[1.5px] shadow-[0_0_24px_rgba(0,212,255,0.28)] transition-all duration-300 hover:shadow-[0_0_32px_rgba(0,212,255,0.48)] hover:scale-[1.03]"
            >
              <span className="relative flex items-center gap-2 rounded-[10.5px] bg-[#0B1020] px-4 py-2 font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-colors duration-300 group-hover:bg-transparent">
                <Download className="h-4 w-4 text-[#00D4FF] group-hover:text-white transition-colors" />
                Download Now
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/15 bg-[#111827]/70 p-2.5 text-white hover:border-[#00D4FF]/60 transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#080B14]/95 backdrop-blur-xl flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <GameLogo size="md" showTagline />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-xl border border-white/15 bg-[#111827] p-2.5 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <motion.nav
              initial={prefersReducedMotion ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.25 }}
              className="flex flex-col gap-3 my-8"
              aria-label="Mobile links"
            >
              {NAV_LINKS.map((item) =>
                item.openFile ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3.5 font-display text-lg font-semibold uppercase tracking-wide text-white hover:border-[#00D4FF]/50 hover:bg-[#00D4FF]/10 transition-colors"
                  >
                    {item.label}
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3.5 font-display text-lg font-semibold uppercase tracking-wide text-white hover:border-[#00D4FF]/50 hover:bg-[#00D4FF]/10 transition-colors"
                  >
                    {item.label}
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                  </Link>
                )
              )}
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <Link
                  href="/support"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-center font-heading text-sm font-semibold text-[#A1A1AA] hover:text-white"
                >
                  Game Support
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-center font-heading text-sm font-semibold text-[#A1A1AA] hover:text-white"
                >
                  Contact Us
                </Link>
              </div>
            </motion.nav>

            <div className="space-y-3">
              <Link
                href="/#download"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#FF6B00] px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_28px_rgba(0,212,255,0.35)]"
              >
                <Download className="h-4 w-4" />
                Download Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
