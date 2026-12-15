import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, escapeHtml, sendOfficialEmail } from "@/lib/mailer";
import { siteConfig } from "@/config/site";

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Technical Support",
  "Gameplay Issue",
  "Bug Report",
  "Feedback and Suggestions",
  "Business Enquiry",
  "Privacy and Data Request",
] as const;

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  mobileNumber: z
    .string()
    .trim()
    .min(6, "Please enter a valid mobile or contact number.")
    .max(30),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(150),
  enquiryType: z.enum(ENQUIRY_TYPES),
  message: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters in your message.")
    .max(3000),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "You must agree to the Privacy Policy before submitting.",
    }),
  }),
  // Honeypot anti-spam field — must remain empty
  website_hp: z.string().max(0).optional().default(""),
  // Form render timestamp to deter instant bot posts
  startedAt: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const rate = checkRateLimit(`contact:${ip}`, 6, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please wait ${rate.retryAfterSec} seconds and try again.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent drop / reject if bot filled honeypot or submitted inhumanly fast (< 1.2s)
    if (
      data.website_hp.length > 0 ||
      (typeof data.startedAt === "number" && Date.now() - data.startedAt < 1200)
    ) {
      return NextResponse.json(
        { ok: false, error: "Submission failed automated spam verification." },
        { status: 400 }
      );
    }

    const recipientType =
      data.enquiryType === "Privacy and Data Request" ? "privacy" : "support";

    const text = [
      `New ${siteConfig.game.name} Website Enquiry`,
      `Company: ${siteConfig.company.name}`,
      `Enquiry Type: ${data.enquiryType}`,
      `Full Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Mobile Number: ${data.mobileNumber}`,
      `Subject: ${data.subject}`,
      "",
      "Message:",
      data.message,
    ].join("\n");

    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827;">
        <h2 style="margin-bottom:8px;">${escapeHtml(
          siteConfig.game.name
        )} — New Contact Enquiry</h2>
        <p><strong>Enquiry Type:</strong> ${escapeHtml(data.enquiryType)}</p>
        <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Mobile Number:</strong> ${escapeHtml(data.mobileNumber)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    `;

    const mailResult = await sendOfficialEmail({
      subject: `[${data.enquiryType}] ${data.subject}`,
      replyTo: data.email,
      text,
      html,
      recipientType,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: mailResult.referenceId,
        delivered: mailResult.delivered,
        message: mailResult.delivered
          ? "Your message has been sent to our support team. Please keep your reference ID for follow-up."
          : "Your enquiry passed validation and was assigned a reference ID. Configure SMTP environment variables to enable live email delivery to your inbox.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[API /contact] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
