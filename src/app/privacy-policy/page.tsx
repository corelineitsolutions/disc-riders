import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  LegalPageShell,
  LegalSectionItem,
} from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.game.name} and its official website operated by ${siteConfig.company.name}.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

const SECTIONS: LegalSectionItem[] = [
  { id: "introduction", number: "1", title: "Introduction" },
  { id: "information-we-collect", number: "2", title: "Information We Collect" },
  {
    id: "personal-non-personal",
    number: "3",
    title: "Personal and Non-Personal Information",
  },
  {
    id: "device-permissions",
    number: "4",
    title: "Device Information and Application Permissions",
  },
  { id: "how-we-use", number: "5", title: "How We Use Your Information" },
  {
    id: "cookies-tracking",
    number: "6",
    title: "Cookies and Website Tracking Technologies",
  },
  {
    id: "advertising-third-party",
    number: "7",
    title: "Advertising and Third-Party Services",
  },
  {
    id: "analytics-crash",
    number: "8",
    title: "Analytics and Crash Reporting",
  },
  { id: "data-sharing", number: "9", title: "Data Sharing and Disclosure" },
  { id: "data-retention", number: "10", title: "Data Retention" },
  { id: "data-security", number: "11", title: "Data Security" },
  { id: "childrens-privacy", number: "12", title: "Children's Privacy" },
  { id: "user-privacy-rights", number: "13", title: "User Privacy Rights" },
  { id: "account-data-deletion", number: "14", title: "Account and Data Deletion" },
  {
    id: "international-transfers",
    number: "15",
    title: "International Data Transfers",
  },
  {
    id: "policy-changes",
    number: "16",
    title: "Changes to This Privacy Policy",
  },
  { id: "contact-information", number: "17", title: "Contact Information" },
];

export default function PrivacyPolicyPage() {
  const { company, game, legal } = siteConfig;

  return (
    <LegalPageShell
      title="Privacy Policy"
      subtitle={`This Privacy Policy explains how ${company.name} handles information on the official ${game.name} website and mobile application. Any unconfirmed mobile SDK or app-specific practices are explicitly marked for verification prior to store publication.`}
      breadcrumbLabel="Privacy Policy"
      effectiveDate={legal.effectiveDate}
      lastUpdatedDate={legal.lastUpdatedDate}
      sections={SECTIONS}
    >
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-100">
        <p className="font-semibold text-white">
          Pre-Publication Verification Notice
        </p>
        <p className="mt-1 leading-relaxed">
          Items enclosed in brackets (such as{" "}
          <code>[Confirmation Pending]</code>) must be reviewed against your
          final mobile build&apos;s integrated SDKs, permissions, age rating, and
          company details before publishing on Google Play or the Apple App
          Store.
        </p>
      </div>

      <section id="introduction" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          1. Introduction
        </h2>
        <p>
          {company.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
          &ldquo;us&rdquo;) operates the official website for{" "}
          <strong>{game.name}</strong> and publishes the {game.name} mobile
          application. We are committed to protecting user privacy in accordance
          with applicable laws and platform standards, including Google Play
          Developer Policies, Apple App Store Guidelines, India&apos;s Digital
          Personal Data Protection Act, 2023 (DPDP Act), the General Data
          Protection Regulation (GDPR), and applicable California privacy laws
          (CCPA/CPRA) where relevant.
        </p>
      </section>

      <section id="information-we-collect" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          2. Information We Collect
        </h2>
        <p>
          <strong>Website Contact &amp; Deletion Forms:</strong> When you
          voluntarily submit our Contact Us or Data Deletion forms on this
          website, we collect the details you provide: full name, email address,
          mobile number (on Contact Us), enquiry type, subject, message content,
          and any player/device reference you choose to share.
        </p>
        <p>
          <strong>Mobile Application Data:</strong>{" "}
          <code>
            [Confirm Before Publication: Specify whether the mobile game
            collects player profiles, cloud save data, or operates purely offline
            on-device without personal registration.]
          </code>
        </p>
      </section>

      <section id="personal-non-personal" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          3. Personal and Non-Personal Information
        </h2>
        <p>
          <strong>Personal Information</strong> includes identifiers that can
          identify you directly or indirectly, such as your name, email address,
          or phone number submitted through support requests.
        </p>
        <p>
          <strong>Non-Personal Information</strong> includes aggregated or
          technical telemetry (such as browser type, screen resolution, or
          general gameplay diagnostics if enabled) that does not directly
          identify a specific individual.
        </p>
      </section>

      <section id="device-permissions" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          4. Device Information and Application Permissions
        </h2>
        <p>
          This website does not request sensitive device hardware permissions
          (such as camera, microphone, contacts, or precise GPS location).
        </p>
        <p>
          <strong>Mobile App Permissions:</strong>{" "}
          <code>
            [Confirm Before Publication: List exact Android manifest
            permissions and iOS Info.plist usage descriptions used by the final
            app build, e.g., network access, vibration/haptics, or storage if
            applicable.]
          </code>
        </p>
      </section>

      <section id="how-we-use" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          5. How We Use Your Information
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            To respond to technical support, bug reports, business enquiries,
            and player feedback submitted through our website.
          </li>
          <li>
            To verify identity and fulfill account or personal data deletion
            requests.
          </li>
          <li>
            To prevent spam and automated abuse on our web forms using basic
            rate limiting and validation checks.
          </li>
          <li>
            To measure optional website engagement only when analytics tools are
            configured and you have explicitly granted consent.
          </li>
        </ul>
      </section>

      <section id="cookies-tracking" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          6. Cookies and Website Tracking Technologies
        </h2>
        <p>
          We store a minimal preference value in your browser&apos;s local
          storage to remember your analytics consent choice. Optional analytics
          or marketing scripts (such as Google Analytics 4, Google Tag Manager,
          Meta Pixel, or Google Ads conversion tags) are strictly inactive
          unless both valid configuration IDs are provided by {company.name} AND
          you click &ldquo;Accept Analytics&rdquo; on our consent banner.
        </p>
      </section>

      <section id="advertising-third-party" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          7. Advertising and Third-Party Services
        </h2>
        <p>
          This website does not display third-party banner ads. External links
          (such as Google Play, Apple App Store, Google Maps, or social channels
          when configured) direct you to third-party platforms governed by their
          own privacy policies.
        </p>
        <p>
          <strong>In-Game Advertising:</strong>{" "}
          <code>
            [Confirm Before Publication: State whether the mobile game includes
            third-party ad SDKs (e.g., Google AdMob, Unity Ads) and link their
            privacy policies, or confirm the game is ad-free.]
          </code>
        </p>
      </section>

      <section id="analytics-crash" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          8. Analytics and Crash Reporting
        </h2>
        <p>
          On the website, optional event tracking (download CTA clicks, trailer
          views, form submissions) runs only after explicit user consent and
          valid measurement ID setup.
        </p>
        <p>
          <strong>In-Game Crash Reporting:</strong>{" "}
          <code>
            [Confirm Before Publication: Specify whether Firebase Crashlytics,
            Play Console vitals, or Apple crash logs are enabled in the mobile
            build.]
          </code>
        </p>
      </section>

      <section id="data-sharing" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          9. Data Sharing and Disclosure
        </h2>
        <p>
          We do not sell your personal information. Support and deletion
          enquiries submitted on this website are transmitted solely to{" "}
          {company.name}&apos;s configured email service provider for customer
          support handling, or disclosed where required by applicable law, court
          order, or legal process.
        </p>
      </section>

      <section id="data-retention" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          10. Data Retention
        </h2>
        <p>
          Support correspondence and deletion request records are retained only as
          long as necessary to resolve your enquiry, maintain audit compliance,
          or satisfy applicable legal obligations{" "}
          <code>
            [Confirm Before Publication: Specify exact retention window, e.g.,
            12–24 months for support tickets]
          </code>
          .
        </p>
      </section>

      <section id="data-security" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          11. Data Security
        </h2>
        <p>
          Website communications use HTTPS/TLS transport encryption when hosted
          on Vercel or standard TLS-enabled infrastructure, along with server-side
          input validation and rate limiting. No method of electronic
          transmission or storage is 100% immune to risk, so we do not make
          absolute security guarantees beyond reasonable technical and
          organizational safeguards.
        </p>
      </section>

      <section id="childrens-privacy" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          12. Children&apos;s Privacy
        </h2>
        <p>
          <code>
            [Confirm Before Publication: State the confirmed target age rating
            (e.g., 13+ / 16+ or Google Play Families Policy compliance). If the
            game is not directed to children under 13 (or the applicable age of
            digital consent under DPDP Act / GDPR), state that we do not
            knowingly collect personal data from children without verifiable
            parental consent.]
          </code>
        </p>
      </section>

      <section id="user-privacy-rights" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          13. User Privacy Rights
        </h2>
        <p>
          Depending on your jurisdiction (including India&apos;s DPDP Act 2023,
          GDPR in the EEA/UK, and California privacy statutes), you may have the
          right to request access to, correction of, withdrawal of consent for,
          or deletion of your personal data, as well as the right to lodge a
          complaint with a competent data protection authority or Grievance
          Officer.
        </p>
      </section>

      <section id="account-data-deletion" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          14. Account and Data Deletion
        </h2>
        <p>
          You may request deletion of personal data or game account records (if
          applicable) at any time through our dedicated{" "}
          <Link
            href="/data-deletion"
            className="text-[#00D4FF] underline hover:text-white"
          >
            Account and Data Deletion page
          </Link>{" "}
          or by contacting our privacy email listed below.
        </p>
      </section>

      <section id="international-transfers" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          15. International Data Transfers
        </h2>
        <p>
          Because our website hosting and email routing infrastructure may
          operate across international regions, information you submit may be
          processed outside your country of residence subject to applicable legal
          safeguards{" "}
          <code>
            [Confirm Before Publication: Note specific hosting/email regions if
            applicable]
          </code>
          .
        </p>
      </section>

      <section id="policy-changes" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          16. Changes to This Privacy Policy
        </h2>
        <p>
          We may update this Privacy Policy periodically to reflect updates to
          our game, website features, or legal obligations. Any revisions will
          be posted on this page with an updated &ldquo;Last Updated&rdquo;
          date.
        </p>
      </section>

      <section id="contact-information" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          17. Contact Information
        </h2>
        <p>
          For privacy-related enquiries, personal information requests, or data
          deletion requests, please contact:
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
            <strong className="text-white">Email:</strong>{" "}
            {company.hasConfirmedPrivacyEmail ? (
              <a
                href={company.privacyEmailHref}
                className="text-[#00D4FF] hover:underline"
              >
                {company.privacyEmail}
              </a>
            ) : (
              company.privacyEmail
            )}
          </p>
          <p>
            <strong className="text-white">Website:</strong>{" "}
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
