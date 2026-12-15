import { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Calendar, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface LegalSectionItem {
  id: string;
  number: string;
  title: string;
}

interface LegalPageShellProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  effectiveDate: string;
  lastUpdatedDate: string;
  sections: LegalSectionItem[];
  children: ReactNode;
}

export function LegalPageShell({
  title,
  subtitle,
  breadcrumbLabel,
  effectiveDate,
  lastUpdatedDate,
  sections,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-[#080B14] pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb + Back to Home */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-[#A1A1AA]">
            <Link href="/" className="hover:text-[#00D4FF] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white font-medium">{breadcrumbLabel}</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/70 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:border-[#00D4FF]/50 hover:text-[#00D4FF] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        {/* Legal Document Header */}
        <header className="mt-8 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3.5 py-1 text-xs font-heading font-semibold uppercase tracking-widest text-[#00D4FF]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.company.name} &bull; {siteConfig.game.name}
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
            {subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-xs sm:text-sm text-[#A1A1AA]">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111827]/70 px-3 py-1.5">
              <Calendar className="h-4 w-4 text-[#00D4FF]" />
              <strong className="text-white">Effective Date:</strong>{" "}
              {effectiveDate}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111827]/70 px-3 py-1.5">
              <Calendar className="h-4 w-4 text-[#FF6B00]" />
              <strong className="text-white">Last Updated:</strong>{" "}
              {lastUpdatedDate}
            </span>
          </div>
        </header>

        {/* Two-column layout: Sticky TOC + High-Contrast Readable Legal Prose */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-24 rounded-2xl border border-white/10 bg-[#0D1322] p-5">
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white mb-4">
                Table of Contents
              </h2>
              <nav aria-label="Section navigation" className="max-h-[65vh] overflow-y-auto pr-1">
                <ol className="space-y-2 text-xs sm:text-sm">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#00D4FF] transition-colors"
                      >
                        <span className="font-mono text-xs text-[#00D4FF] shrink-0 mt-0.5">
                          {section.number}.
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-8 xl:col-span-9 space-y-10 text-[#D4D4D8] leading-relaxed">
            {children}
          </article>
        </div>
      </div>
    </div>
  );
}
