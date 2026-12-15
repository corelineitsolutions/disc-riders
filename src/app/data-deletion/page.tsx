import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  LegalPageShell,
  LegalSectionItem,
} from "@/components/legal/LegalPageShell";
import { DataDeletionForm } from "@/components/legal/DataDeletionForm";

export const metadata: Metadata = {
  title: "Account and Data Deletion",
  description: `Request account or personal data deletion for ${siteConfig.game.name} operated by ${siteConfig.company.name}, in compliance with Google Play and Apple App Store guidelines.`,
  alternates: {
    canonical: "/data-deletion",
  },
};

const SECTIONS: LegalSectionItem[] = [
  { id: "instructions", number: "1", title: "How to Request Data Deletion" },
  { id: "account-procedure", number: "2", title: "Account Deletion Procedure" },
  { id: "eligible-data", number: "3", title: "Types of Data Eligible for Deletion" },
  { id: "retention", number: "4", title: "Data Retention Requirements" },
  { id: "timeframe", number: "5", title: "Expected Processing Timeframe" },
  { id: "request-form", number: "6", title: "Online Data Deletion Request Form" },
  { id: "direct-contact", number: "7", title: "Official Privacy Contact Details" },
];

export default function DataDeletionPage() {
  const { company, game, legal } = siteConfig;

  return (
    <LegalPageShell
      title="Account and Data Deletion"
      subtitle={`Dedicated self-service instructions and request submission portal for deleting personal data or game accounts associated with ${game.name}.`}
      breadcrumbLabel="Data Deletion"
      effectiveDate={legal.effectiveDate}
      lastUpdatedDate={legal.lastUpdatedDate}
      sections={SECTIONS}
    >
      <section id="instructions" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          1. How to Request Data Deletion
        </h2>
        <p>
          Players and website visitors can request the deletion of personal
          information or any associated account data (if player accounts are
          enabled in your version of {game.name}) using either:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            The verified <strong>Online Data Deletion Request Form</strong>{" "}
            below (routed directly to {company.name}&apos;s privacy team).
          </li>
          <li>
            Direct email to{" "}
            {company.hasConfirmedPrivacyEmail ? (
              <a
                href={company.privacyEmailHref}
                className="text-[#00D4FF] underline"
              >
                {company.privacyEmail}
              </a>
            ) : (
              company.privacyEmail
            )}{" "}
            with the subject line &ldquo;{game.name} Data Deletion
            Request&rdquo;.
          </li>
        </ul>
      </section>

      <section id="account-procedure" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          2. Account Deletion Procedure (If Applicable)
        </h2>
        <p>
          If {game.name} stores local-only progress on your device, uninstalling
          the application removes local app data stored on your phone. If cloud
          accounts or online player profiles are used in your release build,
          submitting a verified deletion request triggers permanent removal of
          your account identifier and associated profile records.{" "}
          <code>
            [Confirm Before Publication: Note in-app Delete Account button
            location if account creation is supported inside the game.]
          </code>
        </p>
      </section>

      <section id="eligible-data" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          3. Types of Data Eligible for Deletion
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            Support enquiry records (name, email, mobile number, message history)
            submitted via this website.
          </li>
          <li>
            Player account credentials, profile identifiers, or cloud save
            records (where account systems are active).
          </li>
          <li>
            Optional analytics identifiers tied directly to identifiable
            requests, where technically separable.
          </li>
        </ul>
      </section>

      <section id="retention" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          4. Data Retention Requirements
        </h2>
        <p>
          Certain minimal records may be retained strictly where required by
          applicable law (such as tax, fraud-prevention, security audit logs, or
          mandatory legal compliance obligations) or in anonymized/aggregated
          form that cannot identify you.
        </p>
      </section>

      <section id="timeframe" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          5. Expected Processing Timeframe
        </h2>
        <p>
          Upon receiving your request, {company.name} verifies ownership to
          prevent unauthorized deletion and completes eligible deletion within{" "}
          <code>{legal.dataDeletionProcessingDays}</code>.
        </p>
      </section>

      <section id="request-form" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          6. Online Data Deletion Request Form
        </h2>
        <DataDeletionForm />
      </section>

      <section id="direct-contact" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          7. Official Privacy Contact Details
        </h2>
        <div className="rounded-2xl border border-white/15 bg-[#0D1322] p-6 space-y-2 text-sm">
          <p className="font-display text-base font-bold text-white">
            {company.name}
          </p>
          <p>
            <strong className="text-white">Privacy / Support Email:</strong>{" "}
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
            <strong className="text-white">Office Address:</strong>{" "}
            {company.officeAddress}
          </p>
        </div>
      </section>
    </LegalPageShell>
  );
}
