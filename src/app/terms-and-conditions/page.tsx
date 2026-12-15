import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  LegalPageShell,
  LegalSectionItem,
} from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Official Terms and Conditions governing the use of ${siteConfig.game.name} and this website operated by ${siteConfig.company.name}.`,
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const SECTIONS: LegalSectionItem[] = [
  { id: "introduction", number: "1", title: "Introduction" },
  { id: "acceptance", number: "2", title: "Acceptance of Terms" },
  { id: "eligibility", number: "3", title: "Eligibility and Age Requirements" },
  { id: "license", number: "4", title: "License to Use the Application" },
  { id: "user-responsibilities", number: "5", title: "User Responsibilities" },
  { id: "acceptable-use", number: "6", title: "Acceptable Use Policy" },
  { id: "prohibited-activities", number: "7", title: "Prohibited Activities" },
  {
    id: "fair-gameplay",
    number: "8",
    title: "Fair Gameplay and Anti-Cheating Policy",
  },
  { id: "intellectual-property", number: "9", title: "Intellectual Property Rights" },
  {
    id: "ads-third-party",
    number: "10",
    title: "Advertisements and Third-Party Services",
  },
  { id: "iap-payments", number: "11", title: "In-App Purchases and Payments" },
  { id: "refund-cancellation", number: "12", title: "Refund and Cancellation Policy" },
  { id: "updates", number: "13", title: "Application Updates and Modifications" },
  { id: "availability", number: "14", title: "Service Availability" },
  { id: "warranties", number: "15", title: "Disclaimer of Warranties" },
  { id: "liability", number: "16", title: "Limitation of Liability" },
  { id: "termination", number: "17", title: "Suspension and Termination" },
  {
    id: "governing-law",
    number: "18",
    title: "Governing Law and Dispute Resolution",
  },
  { id: "changes", number: "19", title: "Changes to Terms and Conditions" },
  { id: "contact", number: "20", title: "Contact Information" },
];

export default function TermsAndConditionsPage() {
  const { company, game, legal } = siteConfig;

  return (
    <LegalPageShell
      title="Terms and Conditions"
      subtitle={`These Terms and Conditions govern your access to and use of the ${game.name} mobile application and official website operated by ${company.name}.`}
      breadcrumbLabel="Terms and Conditions"
      effectiveDate={legal.effectiveDate}
      lastUpdatedDate={legal.lastUpdatedDate}
      sections={SECTIONS}
    >
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-100">
        <p className="font-semibold text-white">
          Pre-Publication Legal Verification Notice
        </p>
        <p className="mt-1 leading-relaxed">
          Conditional sections (such as in-app purchases, age minimums, and
          governing jurisdiction) contain clearly marked placeholders until
          confirmed for your final store release.
        </p>
      </div>

      <section id="introduction" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          1. Introduction
        </h2>
        <p>
          Welcome to <strong>{game.name}</strong>, developed and operated by{" "}
          <strong>{company.name}</strong>. These Terms and Conditions
          (&ldquo;Terms&rdquo;) form a legally binding agreement between you and{" "}
          {company.name} regarding your use of our official website and mobile
          game application.
        </p>
      </section>

      <section id="acceptance" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          2. Acceptance of Terms
        </h2>
        <p>
          By accessing this website or downloading, installing, or playing{" "}
          {game.name}, you agree to be bound by these Terms and our{" "}
          <Link
            href="/privacy-policy"
            className="text-[#00D4FF] underline hover:text-white"
          >
            Privacy Policy
          </Link>
          . If you do not agree, do not use the website or application.
        </p>
      </section>

      <section id="eligibility" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          3. Eligibility and Age Requirements
        </h2>
        <p>
          You must meet the minimum age required to consent to digital services
          in your country of residence, or use the application only with the
          supervision and consent of a parent or legal guardian.{" "}
          <code>
            [Confirm Before Publication: Specify exact store age rating, e.g.,
            13+ / Everyone / PEGI rating]
          </code>
        </p>
      </section>

      <section id="license" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          4. License to Use the Application
        </h2>
        <p>
          Subject to your compliance with these Terms, {company.name} grants you
          a limited, non-exclusive, non-transferable, non-sublicensable,
          revocable license to download and use {game.name} for personal,
          non-commercial entertainment purposes on compatible mobile devices you
          own or control.
        </p>
      </section>

      <section id="user-responsibilities" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          5. User Responsibilities
        </h2>
        <p>
          You are responsible for maintaining the security of your device,
          downloading updates only from official app stores, and ensuring that
          any information you submit via our Contact or Support channels is
          accurate and lawful.
        </p>
      </section>

      <section id="acceptable-use" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          6. Acceptable Use Policy
        </h2>
        <p>
          You agree to use {game.name} and its official website strictly for
          lawful purposes and in a manner that does not disrupt servers,
          websites, or the experience of other players.
        </p>
      </section>

      <section id="prohibited-activities" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          7. Prohibited Activities
        </h2>
        <p>
          Subject to mandatory rights under applicable law, you must not:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Copy, redistribute, sell, rent, lease, or commercially exploit the
            application, its artwork, or website assets without prior written
            consent from {company.name}.
          </li>
          <li>
            Reverse-engineer, decompile, disassemble, or attempt to extract
            source code except to the extent expressly permitted by applicable
            statutory law.
          </li>
          <li>
            Interfere with website security, bypass rate limits, or submit
            automated spam through our contact or deletion forms.
          </li>
        </ul>
      </section>

      <section id="fair-gameplay" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          8. Fair Gameplay and Anti-Cheating Policy
        </h2>
        <p>
          {game.name} is built around fair, skill-based competition. Using
          modified APK/IPA builds, memory editors, automated bots, macros,
          exploits, or third-party cheating software to gain an unfair advantage
          or manipulate gameplay mechanics is strictly prohibited.
        </p>
      </section>

      <section id="intellectual-property" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          9. Intellectual Property Rights
        </h2>
        <p>
          All rights, title, and interest in and to {game.name}, including
          software code, 3D models, disc designs, visual effects, audio, logos,
          trademarks, and website content, belong to {company.name} or its
          respective licensors and are protected by applicable intellectual
          property laws.
        </p>
      </section>

      <section id="ads-third-party" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          10. Advertisements and Third-Party Services
        </h2>
        <p>
          External links to app marketplaces, maps, or third-party platforms are
          governed by those third parties&apos; respective terms and policies.{" "}
          <code>
            [Confirm Before Publication: Specify whether in-game advertisements
            or third-party gaming services such as Google Play Games / Game
            Center are used.]
          </code>
        </p>
      </section>

      <section id="iap-payments" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          11. In-App Purchases and Payments (If Applicable)
        </h2>
        <p>
          <code>
            [Confirm Before Publication: Currently, no paid features or in-app
            purchases are confirmed on this website. If in-app purchases or
            subscriptions are added to the mobile game, transactions will be
            processed exclusively by Google Play or Apple App Store under their
            billing terms.]
          </code>
        </p>
      </section>

      <section id="refund-cancellation" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          12. Refund and Cancellation Policy (If Applicable)
        </h2>
        <p>
          <code>
            [Confirm Before Publication: If applicable, refunds for purchases
            made via Google Play or Apple App Store are handled according to the
            respective store&apos;s refund policies and applicable consumer
            protection laws.]
          </code>
        </p>
      </section>

      <section id="updates" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          13. Application Updates and Modifications
        </h2>
        <p>
          {company.name} may release updates, patches, balance adjustments, or
          feature modifications to maintain compatibility, security, and
          gameplay quality. Certain updates may be required to continue using
          the application.
        </p>
      </section>

      <section id="availability" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          14. Service Availability
        </h2>
        <p>
          While we strive for high reliability, website and service availability
          may be interrupted occasionally for maintenance, hosting updates, or
          factors outside our reasonable control.
        </p>
      </section>

      <section id="warranties" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          15. Disclaimer of Warranties
        </h2>
        <p>
          To the fullest extent permitted by applicable consumer protection law,
          the website and application are provided on an &ldquo;as is&rdquo; and
          &ldquo;as available&rdquo; basis without warranties of any kind,
          whether express or implied, including implied warranties of
          merchantability, fitness for a particular purpose, or
          non-infringement. Nothing in these Terms excludes statutory consumer
          guarantees that cannot legally be excluded.
        </p>
      </section>

      <section id="liability" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          16. Limitation of Liability
        </h2>
        <p>
          To the maximum extent permitted by applicable law, {company.name}{" "}
          shall not be liable for any indirect, incidental, consequential, or
          special damages arising out of your use or inability to use the
          website or application. Nothing in these Terms limits liability for
          fraud, gross negligence, death or personal injury caused by
          negligence, or any liability that cannot be excluded under applicable
          law.
        </p>
      </section>

      <section id="termination" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          17. Suspension and Termination
        </h2>
        <p>
          We reserve the right to restrict access or terminate the license
          granted under these Terms if you materially violate these Terms,
          including engaging in cheating, unauthorized redistribution, or
          abusive conduct.
        </p>
      </section>

      <section id="governing-law" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          18. Governing Law and Dispute Resolution
        </h2>
        <p>
          These Terms are governed by the laws of{" "}
          <code>{legal.jurisdiction}</code>, without prejudice to mandatory
          consumer protection rights in your jurisdiction of residence.
        </p>
      </section>

      <section id="changes" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          19. Changes to Terms and Conditions
        </h2>
        <p>
          We may revise these Terms from time to time. Updated Terms take effect
          when posted on this page with a revised &ldquo;Last Updated&rdquo;
          date.
        </p>
      </section>

      <section id="contact" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          20. Contact Information
        </h2>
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
            <strong className="text-white">Support Email:</strong>{" "}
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
        </div>
      </section>
    </LegalPageShell>
  );
}
