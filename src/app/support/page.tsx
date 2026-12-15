import type { Metadata } from "next";
import Link from "next/link";
import {
  LifeBuoy,
  Bug,
  ShieldQuestion,
  Trash2,
  Mail,
  Phone,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Game Support",
  description: `Official player support, troubleshooting, bug reporting, and help center for ${siteConfig.game.name} by ${siteConfig.company.name}.`,
  alternates: {
    canonical: "/support",
  },
};

const SUPPORT_TOPICS = [
  {
    icon: Bug,
    title: "Report a Bug or Crash",
    description:
      "Include your device model, OS version, and steps leading up to the issue so our engineers can reproduce it quickly.",
    accent: "text-[#FF6B00] border-[#FF6B00]/30 bg-[#FF6B00]/10",
  },
  {
    icon: LifeBuoy,
    title: "Gameplay & Controls Help",
    description:
      "Need clarity on aiming, disc throws, dodging, or breaking opponent defenses? Reach our player support desk.",
    accent: "text-[#00D4FF] border-[#00D4FF]/30 bg-[#00D4FF]/10",
  },
  {
    icon: ShieldQuestion,
    title: "Privacy & Legal Enquiries",
    description:
      "Review how information is handled in our Privacy Policy or Terms and Conditions before submitting a ticket.",
    accent: "text-[#7C3AED] border-[#7C3AED]/30 bg-[#7C3AED]/10",
  },
];

export default function SupportPage() {
  const { company, game } = siteConfig;

  return (
    <div className="min-h-screen bg-[#080B14] pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-[#A1A1AA] mb-8"
        >
          <Link href="/" className="hover:text-[#00D4FF] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-white font-medium">Game Support</span>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/10 px-3.5 py-1 text-xs font-heading font-semibold uppercase tracking-[0.22em] text-[#FF6B00]">
            Player Help Center
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            {game.name} Support
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
            Experiencing a technical issue, gameplay question, or need
            assistance from {company.name}? Submit a support ticket below or
            access our self-service privacy and deletion resources.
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

        {/* Direct Support Channels + Pre-selected Support Form */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-lg font-bold uppercase text-white">
                Direct Support Channels
              </h2>
              <div className="space-y-3 text-sm text-[#A1A1AA]">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#00D4FF] shrink-0" />
                  {company.hasConfirmedSupportEmail ? (
                    <a
                      href={company.supportEmailHref}
                      className="text-white hover:text-[#00D4FF] break-all"
                    >
                      {company.supportEmail}
                    </a>
                  ) : (
                    <span className="break-all">{company.supportEmail}</span>
                  )}
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#FF6B00] shrink-0" />
                  {company.hasConfirmedMobile ? (
                    <a
                      href={company.mobileHref}
                      className="text-white hover:text-[#00D4FF]"
                    >
                      {company.mobileNumber}
                    </a>
                  ) : (
                    <span>{company.mobileNumber}</span>
                  )}
                </p>
                <p className="text-xs text-[#A1A1AA] pt-1">
                  <strong className="text-white">Support Hours:</strong>{" "}
                  {company.businessHours}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#FF6B00]">
                <Trash2 className="h-5 w-5" />
                <h2 className="font-display text-base font-bold uppercase text-white">
                  Account &amp; Data Deletion
                </h2>
              </div>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Want to remove personal data or request account deletion? Use
                our dedicated self-service deletion portal.
              </p>
              <Link
                href="/data-deletion"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D4FF] hover:underline"
              >
                Go to Data Deletion Page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm defaultEnquiryType="Technical Support" />
          </div>
        </div>
      </div>
    </div>
  );
}
