import type { Metadata } from "next";
import Link from "next/link";
import {
  LifeBuoy,
  Bug,
  ShieldQuestion,
  Mail,
  Phone,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Clock,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Game Support",
  description: `Official player support, troubleshooting tips, and direct contact options for ${siteConfig.game.name} by ${siteConfig.company.name}.`,
  alternates: {
    canonical: "/support",
  },
};

const SUPPORT_TOPICS = [
  {
    icon: Bug,
    title: "Report a Bug or Crash",
    description:
      "When emailing our support address, please include your device model, OS version, and steps leading up to the issue so our team can investigate.",
    accent: "text-[#FF6B00] border-[#FF6B00]/30 bg-[#FF6B00]/10",
  },
  {
    icon: LifeBuoy,
    title: "Gameplay & Controls Help",
    description:
      "Need clarity on aiming, throwing spinning discs, dodging incoming strikes, or breaking opponent defenses? Reach our support desk directly.",
    accent: "text-[#00D4FF] border-[#00D4FF]/30 bg-[#00D4FF]/10",
  },
  {
    icon: ShieldQuestion,
    title: "Privacy & Legal Enquiries",
    description:
      "Read our Privacy Policy and Terms and Conditions to review how this promotional website operates without collecting personal data.",
    accent: "text-[#7C3AED] border-[#7C3AED]/30 bg-[#7C3AED]/10",
  },
];

export default function SupportPage() {
  const { company, game } = siteConfig;

  return (
    <div className="min-h-screen bg-[#080B14] pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-[#A1A1AA]"
          >
            <Link href="/" className="hover:text-[#00D4FF] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white font-medium">Game Support</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/70 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#00D4FF]/50 hover:text-[#00D4FF] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/10 px-3.5 py-1 text-xs font-heading font-semibold uppercase tracking-[0.22em] text-[#FF6B00]">
            Player Help Center
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            {game.name} Support
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
            Experiencing a technical issue, gameplay question, or need
            assistance from {company.name}? Contact our support team directly
            by email or telephone without submitting any website forms.
          </p>
        </div>

        {/* Support Topic Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SUPPORT_TOPICS.map((topic) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.title}
                className="rounded-2xl border border-white/10 bg-[#0D1322] p-6"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${topic.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-base font-bold uppercase text-white">
                  {topic.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {topic.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Direct Support Channels */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-lg font-bold uppercase text-white">
              Direct Support Channels
            </h2>
            <div className="space-y-4 text-sm text-[#A1A1AA]">
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#00D4FF] shrink-0" />
                {company.hasConfirmedSupportEmail ? (
                  <a
                    href={company.supportEmailHref}
                    className="text-white font-medium hover:text-[#00D4FF] break-all"
                  >
                    {company.supportEmail}
                  </a>
                ) : (
                  <span className="break-all">{company.supportEmail}</span>
                )}
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#FF6B00] shrink-0" />
                {company.hasConfirmedMobile ? (
                  <a
                    href={company.mobileHref}
                    className="text-white font-medium hover:text-[#00D4FF]"
                  >
                    {company.mobileNumber}
                  </a>
                ) : (
                  <span>{company.mobileNumber}</span>
                )}
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#7C3AED] shrink-0" />
                <span>
                  <strong className="text-white">Support Hours:</strong>{" "}
                  {company.businessHours}
                </span>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              {company.hasConfirmedSupportEmail && (
                <a
                  href={company.supportEmailHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-white hover:opacity-90 transition-opacity"
                >
                  <Mail className="h-4 w-4" />
                  Email Support
                </a>
              )}
              {company.hasConfirmedMobile && (
                <a
                  href={company.mobileHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-white hover:border-[#00D4FF]/50 transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#FF6B00]" />
                  Call Support
                </a>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <h2 className="font-display text-lg font-bold uppercase text-white">
                Helpful Resources
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Explore gameplay instructions, frequently asked questions, or
                review our legal and office location details.
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <Link
                href="/#faq"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080B14]/70 px-4 py-3 text-white hover:border-[#00D4FF]/50 transition-colors"
              >
                <span>Frequently Asked Questions</span>
                <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080B14]/70 px-4 py-3 text-white hover:border-[#00D4FF]/50 transition-colors"
              >
                <span>Contact Us &amp; Office Directions</span>
                <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
              </Link>
              <Link
                href="/privacy-policy"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080B14]/70 px-4 py-3 text-white hover:border-[#00D4FF]/50 transition-colors"
              >
                <span>Privacy Policy</span>
                <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
