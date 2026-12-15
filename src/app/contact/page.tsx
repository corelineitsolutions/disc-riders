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
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.company.name} for ${siteConfig.game.name} technical support, gameplay enquiries, business partnerships, or privacy requests.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const { company } = siteConfig;

  return (
    <div className="min-h-screen bg-[#080B14] pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-[#A1A1AA] mb-8"
        >
          <Link href="/" className="hover:text-[#00D4FF] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-white font-medium">Contact Us</span>
        </nav>

        {/* Page Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3.5 py-1 text-xs font-heading font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
            Official Support &amp; Enquiries
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Get in Touch
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
            Have questions, feedback, or need assistance with our game? Our team
            is here to help you. Connect with us for technical support, business
            enquiries, or general information.
          </p>
        </div>

        {/* Main Grid: Company Info + Form */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Official Company Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00D4FF]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-heading uppercase tracking-widest text-[#A1A1AA]">
                    Developer &amp; Publisher
                  </p>
                  <h2 className="font-display text-lg font-bold text-white">
                    {company.name}
                  </h2>
                </div>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-white">{company.officeAddress}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#FF6B00] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Mobile Number
                    </p>
                    {company.hasConfirmedMobile ? (
                      <a
                        href={company.mobileHref}
                        className="mt-0.5 inline-block font-medium text-white hover:text-[#00D4FF] transition-colors"
                      >
                        {company.mobileNumber}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-white">{company.mobileNumber}</p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Support Email
                    </p>
                    {company.hasConfirmedSupportEmail ? (
                      <a
                        href={company.supportEmailHref}
                        className="mt-0.5 inline-block break-all font-medium text-white hover:text-[#00D4FF] transition-colors"
                      >
                        {company.supportEmail}
                      </a>
                    ) : (
                      <p className="mt-0.5 break-all text-white">
                        {company.supportEmail}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-[#7C3AED] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Website
                    </p>
                    {company.hasConfirmedWebsite ? (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block break-all font-medium text-white hover:text-[#00D4FF] transition-colors"
                      >
                        {company.website}
                      </a>
                    ) : (
                      <p className="mt-0.5 break-all text-white">
                        {company.website}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#00D4FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                      Business Hours
                    </p>
                    <p className="mt-0.5 text-white">{company.businessHours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Office Location / Google Maps Card */}
            <div className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-base font-bold uppercase text-white">
                  Office Location
                </h2>
                <a
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#00D4FF]/15 border border-[#00D4FF]/40 px-3 py-1.5 text-xs font-semibold text-[#00D4FF] hover:bg-[#00D4FF]/25 transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                </a>
              </div>

              {company.mapsEmbedUrl ? (
                <div className="overflow-hidden rounded-2xl border border-white/10 aspect-[16/10] bg-[#080B14]">
                  <iframe
                    src={company.mapsEmbedUrl}
                    title={`${company.name} Office Location Map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#080B14]/90 p-5 text-center space-y-2">
                  <MapPin className="h-7 w-7 text-[#00D4FF] mx-auto" />
                  <p className="text-sm font-medium text-white">
                    Google Maps Embed Slot
                  </p>
                  <p className="text-xs leading-relaxed text-[#A1A1AA]">
                    Set <code className="text-[#00D4FF]">NEXT_PUBLIC_MAPS_EMBED_URL</code>{" "}
                    and <code className="text-[#00D4FF]">NEXT_PUBLIC_MAPS_URL</code>{" "}
                    for your verified office pin, or click{" "}
                    <strong className="text-white">Get Directions</strong> above.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
