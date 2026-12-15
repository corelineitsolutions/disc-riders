"use client";

import { FormEvent, useRef, useState } from "react";
import { Trash2, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const PLATFORMS = [
  "Android (Google Play)",
  "iOS (App Store)",
  "Website Only",
  "Other",
] as const;

const SCOPES = [
  "Delete Entire Account & Associated Data",
  "Delete Specific Personal / Support Data Only",
  "Confirm Whether Any Personal Data Is Stored",
] as const;

export function DataDeletionForm() {
  const startedAtRef = useRef<number>(Date.now());
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [playerIdOrDevice, setPlayerIdOrDevice] = useState("");
  const [platform, setPlatform] =
    useState<(typeof PLATFORMS)[number]>("Android (Google Play)");
  const [deletionScope, setDeletionScope] =
    useState<(typeof SCOPES)[number]>(SCOPES[0]);
  const [details, setDetails] = useState("");
  const [confirmIrreversible, setConfirmIrreversible] = useState(false);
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
      const res = await fetch("/api/data-deletion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          playerIdOrDevice,
          platform,
          deletionScope,
          details,
          confirmIrreversible,
          website_hp: honeypot,
          startedAt: startedAtRef.current,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatusMessage({
          type: "error",
          text:
            data.error || "Please review the highlighted fields and try again.",
        });
        return;
      }

      trackEvent("data_deletion_submit", { scope: deletionScope });

      setStatusMessage({
        type: "success",
        text: data.message,
        referenceId: data.referenceId,
      });
      setFullName("");
      setEmail("");
      setPlayerIdOrDevice("");
      setDetails("");
      setConfirmIrreversible(false);
      startedAtRef.current = Date.now();
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while submitting your request. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/15 bg-[#0D1322] p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-display text-lg sm:text-xl font-bold uppercase text-white">
          Submit a Data Deletion Request
        </h3>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          Requests are routed to our privacy team for identity verification and
          fulfillment.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="del_website_hp">Website</label>
        <input
          id="del_website_hp"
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
            htmlFor="del_fullName"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Full Name <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="del_fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="del_email"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Email Address <span className="text-[#FF6B00]">*</span>
          </label>
          <input
            id="del_email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email used in game or support ticket"
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="del_platform"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Platform <span className="text-[#FF6B00]">*</span>
          </label>
          <select
            id="del_platform"
            value={platform}
            onChange={(e) =>
              setPlatform(e.target.value as (typeof PLATFORMS)[number])
            }
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white focus:border-[#00D4FF] focus:outline-none"
          >
            {PLATFORMS.map((p) => (
              <option key={p} value={p} className="bg-[#0D1322]">
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="del_playerId"
            className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
          >
            Player ID / Reference (Optional)
          </label>
          <input
            id="del_playerId"
            type="text"
            value={playerIdOrDevice}
            onChange={(e) => setPlayerIdOrDevice(e.target.value)}
            placeholder="If applicable"
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="del_scope"
          className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
        >
          Deletion Scope <span className="text-[#FF6B00]">*</span>
        </label>
        <select
          id="del_scope"
          value={deletionScope}
          onChange={(e) =>
            setDeletionScope(e.target.value as (typeof SCOPES)[number])
          }
          className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white focus:border-[#00D4FF] focus:outline-none"
        >
          {SCOPES.map((s) => (
            <option key={s} value={s} className="bg-[#0D1322]">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="del_details"
          className="block text-xs font-heading font-semibold uppercase tracking-wider text-white mb-2"
        >
          Additional Details (Optional)
        </label>
        <textarea
          id="del_details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Any additional ticket reference or verification details..."
          className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 focus:border-[#00D4FF] focus:outline-none"
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmIrreversible}
            onChange={(e) => setConfirmIrreversible(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-white/25 bg-[#080B14] text-[#00D4FF] focus:ring-[#00D4FF]"
          />
          <span className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
            I confirm that I am the owner of this data/account and understand
            that deletion is irreversible once verified and processed.{" "}
            <span className="text-[#FF6B00]">*</span>
          </span>
        </label>
        {fieldErrors.confirmIrreversible && (
          <p className="mt-1.5 text-xs text-red-400">
            {fieldErrors.confirmIrreversible}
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
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#7C3AED] px-6 py-3.5 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:opacity-95 disabled:opacity-60 transition-opacity"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Trash2 className="h-4 w-4" />
            Submit Deletion Request
          </>
        )}
      </button>
    </form>
  );
}
