"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Technical Support",
  "Gameplay Issue",
  "Bug Report",
  "Feedback and Suggestions",
  "Business Enquiry",
  "Privacy and Data Request",
] as const;

interface ContactFormProps {
  defaultEnquiryType?: (typeof ENQUIRY_TYPES)[number];
}

export function ContactForm({
  defaultEnquiryType = "General Enquiry",
}: ContactFormProps) {
  const startedAtRef = useRef<number>(Date.now());
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [subject, setSubject] = useState("");
  const [enquiryType, setEnquiryType] =
    useState<(typeof ENQUIRY_TYPES)[number]>(defaultEnquiryType);
  const [message, setMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    referenceId?: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          mobileNumber,
          subject,
          enquiryType,
          message,
          privacyConsent,
          website_hp: honeypot,
          startedAt: startedAtRef.current,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatusMessage({
          type: "error",
          text:
            data.error || "Please review the form fields and submit again.",
        });
        return;
      }

      trackEvent("contact_form_submit", { enquiry_type: enquiryType });

      setStatusMessage({
        type: "success",
        text: data.message,
        referenceId: data.referenceId,
      });
      setFullName("");
      setEmail("");
      setMobileNumber("");
      setSubject("");
      setMessage("");
      setPrivacyConsent(false);
      startedAtRef.current = Date.now();
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/10 bg-[#0D1322] p-6 sm:p-8 shadow-2xl space-y-5"
    >
      <div>
        <h2 className="font-display text-xl sm:text-2xl font-bold uppercase text-white">
          Send Us a Message
        </h2>
        <p className="mt-1.5 text-sm text-[#A1A1AA]">
          All enquiries are validated securely and routed to our official
          support team.
        </p>
      </div>

      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_hp">Website</label>
        <input
          id="website_hp"
          name="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Full Name <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Email Address <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="mobileNumber"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Mobile Number <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="mobileNumber"
            name="mobileNumber"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
          />
          {fieldErrors.mobileNumber && (
            <p className="mt-1.5 text-xs text-red-400">
              {fieldErrors.mobileNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiryType"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Enquiry Type <span className="text-[#FF6B00]">*</span>
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={enquiryType}
            onChange={(e) =>
              setEnquiryType(e.target.value as (typeof ENQUIRY_TYPES)[number])
            }
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#0D1322]">
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
        >
          Subject <span className="text-[#FF6B00]">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Brief summary of your enquiry"
          className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
        />
        {fieldErrors.subject && (
          <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
        >
          Message <span className="text-[#FF6B00]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Please describe your question, device details, or feedback..."
          className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF]"
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-white/25 bg-[#080B14] text-[#00D4FF] focus:ring-[#00D4FF]"
          />
          <span className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
            I agree to the processing of my enquiry details in accordance with
            the{" "}
            <Link
              href="/privacy-policy"
              className="text-[#00D4FF] underline hover:text-white"
            >
              Privacy Policy
            </Link>
            . <span className="text-[#FF6B00]">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent && (
          <p className="mt-1.5 text-xs text-red-400">
            {fieldErrors.privacyConsent}
          </p>
        )}
      </div>

      {statusMessage && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            statusMessage.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-red-500/40 bg-red-500/10 text-red-200"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" />
          )}
          <div>
            <p>{statusMessage.text}</p>
            {statusMessage.referenceId && (
              <p className="mt-1 font-mono text-xs text-white">
                Reference ID: {statusMessage.referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#FF6B00] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(0,212,255,0.28)] hover:opacity-95 disabled:opacity-60 transition-opacity"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Message
          </>
        )}
      </button>
    </form>
  );
}
