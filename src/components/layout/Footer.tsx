import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GameLogo } from "@/components/brand/GameLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = siteConfig.socials.filter((s) => Boolean(s.url));

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060911]">
      {/* Subtle animated decorative disc watermark */}
      <div
        className="pointer-events-none absolute -right-28 -bottom-28 h-80 w-80 opacity-[0.07]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 200 200" fill="none" className="h-full w-full animate-disc-cw">
          <circle
            cx="100"
            cy="100"
            r="90"
            stroke="#00D4FF"
            strokeWidth="2"
            strokeDasharray="24 12"
          />
          <circle
            cx="100"
            cy="100"
            r="64"
            stroke="#FF6B00"
            strokeWidth="2"
            strokeDasharray="16 10"
          />
          <circle cx="100" cy="100" r="32" stroke="#7C3AED" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Game Branding */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <GameLogo size="md" showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              {siteConfig.game.shortDescription}
            </p>
            <div className="pt-1">
              <p className="text-xs font-heading font-semibold uppercase tracking-widest text-white/70 mb-2.5">
                Official Channels
              </p>
              {activeSocials.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {activeSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:border-[#00D4FF]/50 hover:text-white transition-colors"
                    >
                      {social.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#A1A1AA]/80">
                  Social links configurable in{" "}
                  <code className="text-[#00D4FF]">src/config/site.ts</code>
                </p>
              )}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/#home" },
                { label: "About Game", href: "/#about" },
                { label: "Features", href: "/#features" },
                { label: "Gameplay", href: "/#gameplay" },
                { label: "Gallery", href: "/#gallery" },
                { label: "Download", href: "/#download" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#A1A1AA] hover:text-[#00D4FF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Legal and Support */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-4">
              Legal &amp; Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms and Conditions", href: "/terms-and-conditions" },
                { label: "Contact Us", href: "/contact" },
                { label: "Game Support", href: "/support" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#A1A1AA] hover:text-[#00D4FF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/app-ads.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A1A1AA] hover:text-[#00D4FF] transition-colors"
                >
                  Ads (app-ads.txt)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact Information */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li className="font-semibold text-white">
                {siteConfig.company.name}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" />
                <span>{siteConfig.company.officeAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#FF6B00] shrink-0 mt-0.5" />
                {siteConfig.company.hasConfirmedMobile ? (
                  <a
                    href={siteConfig.company.mobileHref}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.company.mobileNumber}
                  </a>
                ) : (
                  <span>{siteConfig.company.mobileNumber}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#00D4FF] shrink-0 mt-0.5" />
                {siteConfig.company.hasConfirmedSupportEmail ? (
                  <a
                    href={siteConfig.company.supportEmailHref}
                    className="break-all hover:text-white transition-colors"
                  >
                    {siteConfig.company.supportEmail}
                  </a>
                ) : (
                  <span className="break-all">
                    {siteConfig.company.supportEmail}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
                <span>{siteConfig.company.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A1A1AA] sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.company.name}. All Rights Reserved.
          </p>
          <p className="text-center sm:text-right">
            Official website for{" "}
            <span className="text-white font-medium">{siteConfig.game.name}</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
