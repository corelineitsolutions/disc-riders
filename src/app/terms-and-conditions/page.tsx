import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  LegalPageShell,
  LegalSectionItem,
} from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for using the ${siteConfig.game.name} informational and promotional website operated by ${siteConfig.company.name}.`,
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const SECTIONS: LegalSectionItem[] = [
  { id: "acceptance-of-terms", number: "1", title: "Acceptance of Terms" },
  { id: "purpose-of-website", number: "2", title: "Purpose of the Website" },
  { id: "website-usage", number: "3", title: "Website Usage" },
  {
    id: "intellectual-property",
    number: "4",
    title: "Intellectual Property Rights",
  },
  { id: "prohibited-activities", number: "5", title: "Prohibited Activities" },
  {
    id: "no-website-transactions",
    number: "6",
    title: "No Website Transactions",
  },
  { id: "third-party-links", number: "7", title: "Third-Party Links" },
  {
    id: "mobile-application-usage",
    number: "8",
    title: "Mobile Application Usage",
  },
  { id: "disclaimer", number: "9", title: "Disclaimer" },
  {
    id: "limitation-of-liability",
    number: "10",
    title: "Limitation of Liability",
  },
  { id: "website-modifications", number: "11", title: "Website Modifications" },
  { id: "governing-law", number: "12", title: "Governing Law" },
  { id: "contact-information", number: "13", title: "Contact Information" },
];

export default function TermsAndConditionsPage() {
  const { company, game, legal } = siteConfig;

  return (
    <LegalPageShell
      title="Terms and Conditions"
      subtitle={`These Terms and Conditions govern your access to and use of the ${game.name} informational and promotional website operated by ${company.name}.`}
      breadcrumbLabel="Terms and Conditions"
      effectiveDate={legal.effectiveDate}
      lastUpdatedDate={legal.lastUpdatedDate}
      sections={SECTIONS}
    >
      <section id="acceptance-of-terms" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or browsing this website operated by{" "}
          <strong>{company.name}</strong>, you agree to comply with and be bound
          by these Terms and Conditions and our{" "}
          <Link
            href="/privacy-policy"
            className="text-[#00D4FF] underline hover:text-white"
          >
            Privacy Policy
          </Link>
          . If you do not agree with any part of these Terms and Conditions,
          please discontinue using the website.
        </p>
      </section>

      <section id="purpose-of-website" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          2. Purpose of the Website
        </h2>
        <p>
          This website serves strictly as an informational and promotional
          platform for the mobile gaming application{" "}
          <strong>{game.name}</strong>. It provides visitors with gameplay
          descriptions, feature overviews, promotional screenshots, gameplay
          trailer showcases, company contact details, and links to official
          external application download platforms.
        </p>
      </section>

      <section id="website-usage" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          3. Website Usage
        </h2>
        <p>
          Visitors may access and browse this website solely for lawful personal
          and informational purposes. No account registration, user login,
          subscription, or submission of personal information is required to
          access any content published on this website.
        </p>
      </section>

      <section id="intellectual-property" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          4. Intellectual Property Rights
        </h2>
        <p>
          All original website content, game branding, logos, visual graphics,
          3D assets, screenshots, promotional videos, text, UI designs, and
          software owned by or licensed to {company.name} are protected by
          applicable copyright, trademark, and intellectual property laws.
        </p>
        <p>
          Unauthorized commercial reproduction, redistribution, modification,
          scraping, or misuse of protected content is strictly prohibited,
          subject to applicable statutory exceptions.
        </p>
      </section>

      <section id="prohibited-activities" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          5. Prohibited Activities
        </h2>
        <p>When using this website, you must not:</p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Attempt unauthorized access to website infrastructure, servers, or
            supporting networks.
          </li>
          <li>
            Distribute malware, viruses, automated exploits, or malicious
            scripts.
          </li>
          <li>
            Interfere with website functionality, availability, or performance.
          </li>
          <li>
            Misuse {company.name} or {game.name} branding, trademarks, or
            intellectual property.
          </li>
          <li>Use the website for any unlawful or fraudulent activity.</li>
          <li>
            Impersonate {company.name}, its representatives, or its official
            support channels.
          </li>
        </ul>
      </section>

      <section id="no-website-transactions" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          6. No Website Transactions
        </h2>
        <p>
          This website is purely informational and promotional and does not
          conduct commercial transactions:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>The website does not process payments.</li>
          <li>The website does not sell subscriptions or digital items.</li>
          <li>
            The website does not collect banking, card, or financial information.
          </li>
          <li>The website does not provide or manage user accounts.</li>
          <li>
            Application downloads are handled exclusively through official
            external platforms when available.
          </li>
        </ul>
      </section>

      <section id="third-party-links" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          7. Third-Party Links
        </h2>
        <p>
          This website may redirect visitors to external application stores
          (such as Google Play Store and Apple App Store), official social media
          platforms, our official company website, or Google Maps for office
          directions. Those third-party platforms are governed solely by their
          respective terms and privacy policies, and {company.name} is not
          responsible for third-party content or availability.
        </p>
      </section>

      <section id="mobile-application-usage" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          8. Mobile Application Usage
        </h2>
        <p>
          Downloading, installing, and using the {game.name} mobile gaming
          application is separate from browsing this website and may be subject
          to dedicated mobile application terms, fair-play rules, and the
          applicable policies of the app marketplace from which it is
          downloaded.
        </p>
      </section>

      <section id="disclaimer" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          9. Disclaimer
        </h2>
        <p>
          Website content is provided strictly for general informational and
          promotional purposes on an &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo; basis. While {company.name} aims to keep published
          information accurate and up to date, we do not warrant uninterrupted
          website availability or absolute completeness or accuracy at all
          times.
        </p>
      </section>

      <section id="limitation-of-liability" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          10. Limitation of Liability
        </h2>
        <p>
          To the maximum extent permitted by applicable law, {company.name}{" "}
          shall not be liable for any indirect, incidental, consequential, or
          special damages resulting from your access to or inability to access
          this informational website, temporary technical interruptions, or the
          services and content of external third-party platforms linked from
          this website. Nothing in these Terms limits or excludes any statutory
          consumer rights or liabilities that cannot lawfully be excluded.
        </p>
      </section>

      <section id="website-modifications" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          11. Website Modifications
        </h2>
        <p>
          {company.name} reserves the right to update, modify, suspend, or
          discontinue any website content, media, or functionality at any time
          when necessary, as well as to revise these Terms and Conditions by
          updating the Effective Date and Last Updated Date on this page.
        </p>
      </section>

      <section id="governing-law" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          12. Governing Law
        </h2>
        <p>
          These Terms and Conditions shall be governed by and construed in
          accordance with the applicable laws of India, subject to mandatory
          consumer protection rights and applicable jurisdiction requirements.
        </p>
      </section>

      <section id="contact-information" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          13. Contact Information
        </h2>
        <p>
          For questions regarding these Terms and Conditions, please contact:
        </p>
        <div className="rounded-2xl border border-white/15 bg-[#0D1322] p-6 space-y-2 text-sm">
          <p className="font-display text-base font-bold text-white">
            {company.name}
          </p>
          <p>
            <strong className="text-white">Office Address:</strong>{" "}
            {company.officeAddress}
          </p>
          <p>
            <strong className="text-white">Mobile Number:</strong>{" "}
            {company.hasConfirmedMobile ? (
              <a
                href={company.mobileHref}
                className="text-[#00D4FF] hover:underline"
              >
                {company.mobileNumber}
              </a>
            ) : (
              company.mobileNumber
            )}
          </p>
          <p>
            <strong className="text-white">Email Address:</strong>{" "}
            {company.hasConfirmedSupportEmail ? (
              <a
                href={company.supportEmailHref}
                className="text-[#00D4FF] hover:underline"
              >
                {company.supportEmail}
              </a>
            ) : (
              company.supportEmail
            )}
          </p>
          <p>
            <strong className="text-white">Company Website:</strong>{" "}
            {company.hasConfirmedWebsite ? (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00D4FF] hover:underline"
              >
                {company.website}
              </a>
            ) : (
              company.website
            )}
          </p>
        </div>
      </section>
    </LegalPageShell>
  );
}
