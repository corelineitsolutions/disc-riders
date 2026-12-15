import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, escapeHtml, sendOfficialEmail } from "@/lib/mailer";
import { siteConfig } from "@/config/site";

const DELETION_SCOPES = [
  "Delete Entire Account & Associated Data",
  "Delete Specific Personal / Support Data Only",
  "Confirm Whether Any Personal Data Is Stored",
] as const;

const deletionSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z
    .string()
    .trim()
    .email("Please enter the email associated with your enquiry or account.")
    .max(150),
  playerIdOrDevice: z
    .string()
    .trim()
    .max(120)
    .optional()
    .default(""),
  platform: z.enum(["Android (Google Play)", "iOS (App Store)", "Website Only", "Other"]),
  deletionScope: z.enum(DELETION_SCOPES),
  details: z.string().trim().max(2000).optional().default(""),
  confirmIrreversible: z.literal(true, {
    errorMap: () => ({
      message:
        "Please confirm that you understand data deletion requests are permanent once processed.",
    }),
  }),
  website_hp: z.string().max(0).optional().default(""),
  startedAt: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const rate = checkRateLimit(`deletion:${ip}`, 4, 15 * 60 * 1000);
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
    const parsed = deletionSchema.safeParse(body);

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

    if (
      data.website_hp.length > 0 ||
      (typeof data.startedAt === "number" && Date.now() - data.startedAt < 1200)
    ) {
      return NextResponse.json(
        { ok: false, error: "Submission failed automated verification." },
        { status: 400 }
      );
    }

    const text = [
      `${siteConfig.game.name} — Account / Data Deletion Request`,
      `Company: ${siteConfig.company.name}`,
      `Full Name: ${data.fullName}`,
      `Contact Email: ${data.email}`,
      `Platform: ${data.platform}`,
      `Player ID / Device Reference: ${data.playerIdOrDevice || "Not provided"}`,
      `Request Scope: ${data.deletionScope}`,
      "",
      "Additional Notes:",
      data.details || "None provided",
    ].join("\n");

    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827;">
        <h2>${escapeHtml(siteConfig.game.name)} — Data Deletion Request</h2>
        <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Platform:</strong> ${escapeHtml(data.platform)}</p>
        <p><strong>Player ID / Device Reference:</strong> ${escapeHtml(
          data.playerIdOrDevice || "Not provided"
        )}</p>
        <p><strong>Scope:</strong> ${escapeHtml(data.deletionScope)}</p>
        <p><strong>Details:</strong> ${escapeHtml(data.details || "None provided")}</p>
      </div>
    `;

    const mailResult = await sendOfficialEmail({
      subject: `Data Deletion Request — ${data.deletionScope}`,
      replyTo: data.email,
      text,
      html,
      recipientType: "privacy",
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: mailResult.referenceId,
        delivered: mailResult.delivered,
        message: mailResult.delivered
          ? "Your deletion request has been submitted to our privacy team. We will verify ownership and process it according to our Privacy Policy."
          : "Your deletion request passed validation and was assigned a reference ID. Configure SMTP environment variables to deliver deletion requests directly to your privacy inbox.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[API /data-deletion] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
