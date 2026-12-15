import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import {
  LegalPageShell,
  LegalSectionItem,
} from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for the ${siteConfig.game.name} informational and promotional website operated by ${siteConfig.company.name}.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

const SECTIONS: LegalSectionItem[] = [
  { id: "information-collection", number: "1", title: "Information Collection" },
  { id: "cookies-and-tracking", number: "2", title: "Cookies and Tracking" },
  { id: "data-sharing", number: "3", title: "Data Sharing" },
  {
    id: "hosting-technical-info",
    number: "4",
    title: "Hosting and Technical Information",
  },
  { id: "external-links", number: "5", title: "External Links" },
  {
    id: "mobile-application-privacy",
    number: "6",
    title: "Mobile Application Privacy",
  },
  { id: "childrens-privacy", number: "7", title: "Children's Privacy" },
  {
    id: "data-retention-deletion",
    number: "8",
    title: "Data Retention and Deletion",
  },
  { id: "direct-communication", number: "9", title: "Direct Communication" },
  {
    id: "changes-to-policy",
    number: "10",
    title: "Changes to Privacy Policy",
  },
  { id: "contact-information", number: "11", title: "Contact Information" },
];

export default function PrivacyPolicyPage() {
  const { company, game, legal } = siteConfig;

  return (
    <LegalPageShell
      title="Privacy Policy"
      subtitle={`This Privacy Policy applies to the official ${game.name} informational and promotional website operated by ${company.name}. The website is designed strictly to present game information and official download links without collecting visitors' personal information.`}
      breadcrumbLabel="Privacy Policy"
      effectiveDate={legal.effectiveDate}
      lastUpdatedDate={legal.lastUpdatedDate}
      sections={SECTIONS}
    >
      <section id="information-collection" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          1. Information Collection
        </h2>
        <p>
          This website is strictly an informational and promotional platform for{" "}
          <strong>{game.name}</strong>, developed by{" "}
          <strong>{company.name}</strong>. We do not intentionally collect,
          store, or process personal information from visitors browsing this
          website:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>We do not collect personal information through the website.</li>
          <li>
            We do not require user registration or account creation on the
            website.
          </li>
          <li>
            We do not request names, email addresses, mobile numbers, or
            personal details through website forms.
          </li>
          <li>We do not maintain a database of website visitors.</li>
          <li>
            We do not collect payment or financial information through the
            website.
          </li>
        </ul>
      </section>

      <section id="cookies-and-tracking" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          2. Cookies and Tracking
        </h2>
        <p>
          We respect visitor privacy and keep the website free from behavioral
          advertising and analytics surveillance:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>The website does not use advertising cookies.</li>
          <li>The website does not use tracking cookies.</li>
          <li>
            The website does not use Google Analytics, Meta Pixel, or other
            visitor tracking technologies.
          </li>
          <li>The website does not create visitor profiles.</li>
          <li>The website does not track visitors across other websites.</li>
        </ul>
      </section>

      <section id="data-sharing" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          3. Data Sharing
        </h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>We do not sell visitors&apos; personal information.</li>
          <li>
            We do not share personal information collected through the website
            with advertisers or marketing agencies.
          </li>
          <li>
            We do not use website visitor information for targeted advertising.
          </li>
        </ul>
      </section>

      <section id="hosting-technical-info" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          4. Hosting and Technical Information
        </h2>
        <p>
          When you access any website over the internet, the underlying web
          hosting provider (such as Vercel or standard cloud infrastructure) may
          automatically receive and process limited technical request metadata
          — such as IP addresses, browser type/user-agent strings, requested URLs,
          timestamps, and standard server request logs — strictly as part of
          routine network delivery, DDoS protection, security monitoring, and
          infrastructure maintenance.
        </p>
        <p>
          {company.name} does not use hosting infrastructure logs to build
          visitor profiles or identify individual visitors. Any automated server
          logging is governed by the hosting provider&apos;s standard
          infrastructure operations and retention schedule.
        </p>
      </section>

      <section id="external-links" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          5. External Links
        </h2>
        <p>
          The website may contain links to external platforms and services,
          including:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Google Play Store</li>
          <li>Apple App Store</li>
          <li>Official social media platforms</li>
          <li>Official company website</li>
          <li>Google Maps (for directions via external navigation link)</li>
        </ul>
        <p>
          These external platforms operate independently under their own privacy
          policies and terms. {company.name} is not responsible for the
          content, security, or independent privacy practices of external
          websites or third-party platforms.
        </p>
      </section>

      <section
        id="mobile-application-privacy"
        className="scroll-mt-28 space-y-3"
      >
        <h2 className="font-display text-xl font-bold text-white">
          6. Mobile Application Privacy
        </h2>
        <p>
          This Privacy Policy describes the practices of this promotional
          website only. The <strong>{game.name}</strong> mobile gaming
          application is a separate software product distributed through mobile
          app stores, and its data handling should not be assumed to be identical
          to that of this informational website.
        </p>
        <p>
          If the mobile gaming application uses advertisements, in-app analytics,
          crash reporting, third-party SDKs, or device permissions, a dedicated
          application privacy policy and store data safety disclosure must
          accurately describe those mobile app practices separately.
        </p>
      </section>

      <section id="childrens-privacy" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          7. Children&apos;s Privacy
        </h2>
        <p>
          This promotional website does not intentionally request, target, or
          collect personal information from children. Because the website does
          not offer user registration or data-collection forms, no personal
          information is gathered from visitors of any age through the website.
          Separate age eligibility or children&apos;s privacy disclosures for the
          mobile game itself are governed by the application&apos;s official app
          store listing and dedicated app privacy notice.
        </p>
      </section>

      <section id="data-retention-deletion" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          8. Data Retention and Deletion
        </h2>
        <p>
          Because this website does not maintain user accounts, login systems,
          or web forms that collect personal details, {company.name} does not
          maintain a personal visitor database on this website requiring
          website account deletion.
        </p>
        <p>
          Standard network or security request logs generated transiently by the
          hosting provider are retained only for the limited operational and
          security duration determined by the hosting infrastructure.
        </p>
      </section>

      <section id="direct-communication" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          9. Direct Communication
        </h2>
        <p>
          If you voluntarily choose to contact {company.name} directly using our
          published email address, telephone number, or WhatsApp (where
          available), any details you choose to include in your message (such as
          your name, phone number, email address, or enquiry details) will be
          received solely through that communication channel and used to respond
          to your enquiry. Such voluntary direct communication is separate from
          automated website data collection.
        </p>
      </section>

      <section id="changes-to-policy" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">
          10. Changes to Privacy Policy
        </h2>
        <p>
          We may update this Privacy Policy from time to time if website
          functionality, applicable laws, or our privacy practices change. Any
          updates will be published on this page with the revised Effective Date
          and Last Updated Date shown at the top of this document.
        </p>
      </section>

      <section id="contact-information" className="scroll-mt-28 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          11. Contact Information
        </h2>
        <p>
          If you have any questions about this Privacy Policy or wish to contact
          us directly, please use our verified company details:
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
