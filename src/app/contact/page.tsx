import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Navigation,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Official contact information for ${siteConfig.company.name}, developer of ${siteConfig.game.name}. Call, email, or get directions directly without submitting any web form.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const { company } = siteConfig;

  return (
    <div className="min-h-screen bg-[#080B14] pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb + Back to Home */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-[#A1A1AA]"
          >
            <Link href="/" className="hover:text-[#00D4FF] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white font-medium">Contact Us</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/70 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#00D4FF]/50 hover:text-[#00D4FF] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        {/* Page Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3.5 py-1 text-xs font-heading font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
            Direct Official Channels
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Get in Touch
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
            Have questions, feedback, or need assistance with{" "}
            <strong className="text-white">{siteConfig.game.name}</strong>?
            Reach {company.name} directly by phone, email, or external
            navigation links — no web forms or personal data collection
            required.
          </p>
        </div>

        {/* Direct Action Cards + Verified Company Details */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Verified Official Company Details */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3.5 border-b border-white/10 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00D4FF]">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-heading uppercase tracking-widest text-[#A1A1AA]">
                  Official Company Details
                </p>
                <h2 className="font-display text-xl font-bold text-white">
                  {company.name}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#080B14]/70 p-4 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Office Address
                  </p>
                  <p className="mt-1 text-sm text-white leading-relaxed">
                    {company.officeAddress}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080B14]/70 p-4 flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Mobile Number
                  </p>
                  {company.hasConfirmedMobile ? (
                    <a
                      href={company.mobileHref}
                      className="mt-1 inline-block text-sm font-semibold text-white hover:text-[#00D4FF] transition-colors"
                    >
                      {company.mobileNumber}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-white">
                      {company.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080B14]/70 p-4 flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Email Address
                  </p>
                  {company.hasConfirmedSupportEmail ? (
                    <a
                      href={company.supportEmailHref}
                      className="mt-1 inline-block break-all text-sm font-semibold text-white hover:text-[#00D4FF] transition-colors"
                    >
                      {company.supportEmail}
                    </a>
                  ) : (
                    <p className="mt-1 break-all text-sm text-white">
                      {company.supportEmail}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080B14]/70 p-4 flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#7C3AED] shrink-0 mt-0.5" />
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Business Hours
                  </p>
                  <p className="mt-1 text-sm text-white">
                    {company.businessHours}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-2 rounded-2xl border border-white/10 bg-[#080B14]/70 p-4 flex items-start gap-3">
                <Globe className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                    Official Website
                  </p>
                  {company.hasConfirmedWebsite ? (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 break-all text-sm font-semibold text-white hover:text-[#00D4FF] transition-colors"
                    >
                      {company.website}
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <p className="mt-1 break-all text-sm text-white">
                      {company.website}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#00D4FF]/20 bg-[#00D4FF]/[0.05] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#A1A1AA]">
              <ShieldCheck className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                This website does not collect personal details via forms or
                embedded third-party map frames. Contacting us directly by phone
                or email is voluntary and handled outside the website.
              </p>
            </div>
          </div>

          {/* Right: Direct Action Buttons */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold uppercase text-white">
                Quick Contact Actions
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                Choose a direct communication or navigation option below:
              </p>
            </div>

            <div className="space-y-3.5">
              {company.hasConfirmedMobile && (
                <a
                  href={company.mobileHref}
                  className="flex w-full items-center justify-between rounded-2xl bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] px-5 py-4 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(0,212,255,0.28)] hover:opacity-95 transition-opacity"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-5 w-5" />
                    Call Us
                  </span>
                  <span className="font-mono text-xs opacity-90">
                    {company.mobileNumber}
                  </span>
                </a>
              )}

              {company.hasConfirmedSupportEmail && (
                <a
                  href={company.supportEmailHref}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-5 py-4 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-[#00D4FF]/20 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#00D4FF]" />
                    Email Us
                  </span>
                  <span className="text-xs font-sans font-medium text-[#A1A1AA] truncate max-w-[170px]">
                    {company.supportEmail}
                  </span>
                </a>
              )}

              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between rounded-2xl border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-5 py-4 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-[#FF6B00]/20 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Navigation className="h-5 w-5 text-[#FF6B00]" />
                  Get Directions
                </span>
                <ExternalLink className="h-4 w-4 text-[#FF6B00]" />
              </a>

              {company.hasConfirmedWebsite ? (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 font-display text-sm font-bold uppercase tracking-wider text-white hover:border-[#00D4FF]/50 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-[#00D4FF]" />
                    Visit Company Website
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#A1A1AA]" />
                </a>
              ) : (
                <div className="flex w-full items-center justify-between rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-4 text-sm text-[#A1A1AA]">
                  <span className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-[#A1A1AA]" />
                    Visit Company Website
                  </span>
                  <span className="text-xs">URL Pending</span>
                </div>
              )}

              {company.hasConfirmedWhatsapp && (
                <a
                  href={company.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-4 font-display text-sm font-bold uppercase tracking-wider text-white hover:bg-emerald-500/20 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-emerald-400" />
                    WhatsApp Us
                  </span>
                  <ExternalLink className="h-4 w-4 text-emerald-400" />
                </a>
              )}
            </div>

            <div className="border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A1A1AA]">
              <Link href="/privacy-policy" className="hover:text-[#00D4FF]">
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-[#00D4FF]"
              >
                Terms &amp; Conditions
              </Link>
              <Link href="/support" className="hover:text-[#00D4FF]">
                Game Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
