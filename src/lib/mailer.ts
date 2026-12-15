import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

export interface SendEmailPayload {
  subject: string;
  replyTo: string;
  text: string;
  html: string;
  recipientType?: "support" | "privacy";
}

export interface SendEmailResult {
  delivered: boolean;
  mode: "smtp" | "unconfigured";
  referenceId: string;
}

/**
 * Simple in-memory sliding-window rate limiter keyed by IP/route for serverless
 * / Node instances. Helps mitigate basic spam bursts alongside honeypot checks.
 */
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  maxRequests = 6,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = rateLimitStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendOfficialEmail(
  payload: SendEmailPayload
): Promise<SendEmailResult> {
  const referenceId = `DR-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true";

  const recipient =
    payload.recipientType === "privacy"
      ? process.env.PRIVACY_RECIPIENT_EMAIL?.trim() ||
        process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
        process.env.NEXT_PUBLIC_PRIVACY_EMAIL?.trim() ||
        process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
        siteConfig.company.privacyEmail
      : process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
        process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
        siteConfig.company.supportEmail;

  if (!smtpHost || !smtpUser || !smtpPass || !recipient) {
    // Log sanitized metadata on server when SMTP is not yet configured in environment
    console.info(
      `[DiscRider Mailer] SMTP not configured. Logged submission ${referenceId} for ${
        payload.recipientType ?? "support"
      }.`
    );
    return {
      delivered: false,
      mode: "unconfigured",
      referenceId,
    };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const fromHeader =
    process.env.SMTP_FROM?.trim() ||
    `${siteConfig.game.name} Support <${smtpUser}>`;

  await transporter.sendMail({
    from: fromHeader,
    to: recipient,
    replyTo: payload.replyTo,
    subject: `[${referenceId}] ${payload.subject}`,
    text: `${payload.text}\n\nReference ID: ${referenceId}`,
    html: `${payload.html}<p style="color:#666;font-size:12px;margin-top:16px;">Reference ID: ${escapeHtml(
      referenceId
    )}</p>`,
  });

  return {
    delivered: true,
    mode: "smtp",
    referenceId,
  };
}
