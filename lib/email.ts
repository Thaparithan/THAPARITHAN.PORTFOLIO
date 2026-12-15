import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";
import { Resend } from "resend";

export interface EmailPayload {
  kind: "contact" | "teaching-inquiry" | "freelance-inquiry";
  subject: string;
  replyTo: string;
  senderName: string;
  toEmails?: string[];
  fields: Record<string, string>;
}

export interface EmailDeliveryResult {
  ok: boolean;
  deliveredVia: "resend" | "smtp" | "recorded-locally" | "unconfigured";
  referenceId: string;
  message: string;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateStore = new Map<string, number[]>();

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateStore.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateStore.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateStore.set(ip, timestamps);
  return true;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveRecipients(payload: EmailPayload): string[] {
  if (payload.toEmails && payload.toEmails.length > 0) {
    return payload.toEmails;
  }
  if (payload.kind === "teaching-inquiry") {
    const raw =
      process.env.TEACHING_TO_EMAILS || "thaparithan2004r@gmail.com,thaparithan29@gmail.com";
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (payload.kind === "freelance-inquiry") {
    const raw = process.env.FREELANCE_TO_EMAIL || "zynor.tta29@gmail.com";
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  const raw = process.env.CONTACT_TO_EMAIL || "thaparithan29@gmail.com";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function buildHtmlBody(payload: EmailPayload, referenceId: string): string {
  const rows = Object.entries(payload.fields)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #1e293b;color:#94a3b8;font-size:13px;font-weight:600;width:190px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #1e293b;color:#f8fafc;font-size:14px;white-space:pre-wrap;">
            ${escapeHtml(value)}
          </td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Inter,Segoe UI,Arial,sans-serif;background:#050814;color:#f8fafc;padding:28px;">
      <div style="max-width:640px;margin:0 auto;background:#0f172a;border:1px solid rgba(255,255,255,0.1);border-radius:14px;overflow:hidden;">
        <div style="padding:22px 24px;border-bottom:1px solid rgba(255,255,255,0.08);background:linear-gradient(135deg,rgba(0,229,255,0.12),rgba(124,58,237,0.14));">
          <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#00e5ff;font-weight:700;">
            ZYNOR · THAPARITHAN.COM · ${escapeHtml(payload.kind.toUpperCase())}
          </div>
          <h2 style="margin:8px 0 0;font-size:20px;color:#f8fafc;">${escapeHtml(payload.subject)}</h2>
          <p style="margin:6px 0 0;font-size:12px;color:#94a3b8;">Reference ID: ${escapeHtml(referenceId)}</p>
        </div>
        <table style="width:100%;border-collapse:collapse;">
          ${rows}
        </table>
        <div style="padding:16px 24px;font-size:12px;color:#64748b;">
          Note: Booking & service inquiries require explicit confirmation before scheduling or engagement.
        </div>
      </div>
    </div>
  `;
}

function buildTextBody(payload: EmailPayload, referenceId: string): string {
  const lines = [
    `[${payload.kind.toUpperCase()}] ${payload.subject}`,
    `Reference ID: ${referenceId}`,
    `Timestamp: ${new Date().toISOString()}`,
    "---",
    ...Object.entries(payload.fields).map(([k, v]) => `${k}: ${v}`),
  ];
  return lines.join("\n");
}

function recordLocalInquiry(
  payload: EmailPayload,
  referenceId: string,
  recipients: string[]
): boolean {
  try {
    const filePath = path.join(process.cwd(), "data", "inquiries-local.json");
    let existing: unknown[] = [];
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
      if (Array.isArray(parsed)) existing = parsed;
    }
    existing.unshift({
      referenceId,
      kind: payload.kind,
      recipients,
      subject: payload.subject,
      senderName: payload.senderName,
      replyTo: payload.replyTo,
      fields: payload.fields,
      status: "pending-review",
      receivedAt: new Date().toISOString(),
    });
    fs.writeFileSync(filePath, JSON.stringify(existing.slice(0, 200), null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export async function deliverInquiryEmail(payload: EmailPayload): Promise<EmailDeliveryResult> {
  const referenceId = `ZYN-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const recipients = resolveRecipients(payload);
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Zynor Portfolio <onboarding@resend.dev>";
  const html = buildHtmlBody(payload, referenceId);
  const text = buildTextBody(payload, referenceId);

  const storedLocally = recordLocalInquiry(payload, referenceId, recipients);

  // Option A: Resend
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const result = await resend.emails.send({
        from: fromEmail,
        to: recipients,
        replyTo: payload.replyTo,
        subject: payload.subject,
        html,
        text,
      });

      if (!result.error) {
        return {
          ok: true,
          deliveredVia: "resend",
          referenceId,
          message:
            "Your inquiry has been delivered by email for review. Please note this is a request and awaits direct confirmation.",
        };
      }
    } catch {
      // Fall through
    }
  }

  // Option B: SMTP via Nodemailer
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: recipients.join(", "),
        replyTo: payload.replyTo,
        subject: payload.subject,
        html,
        text,
      });

      return {
        ok: true,
        deliveredVia: "smtp",
        referenceId,
        message:
          "Your inquiry has been sent by email for review. Please note this is a request and awaits direct confirmation.",
      };
    } catch {
      // Fall through
    }
  }

  const fallbackChannel =
    payload.kind === "freelance-inquiry"
      ? "zynor.tta29@gmail.com or WhatsApp (0759596420)"
      : payload.kind === "teaching-inquiry"
        ? "thaparithan2004r@gmail.com / thaparithan29@gmail.com or WhatsApp (0762000458)"
        : "thaparithan29@gmail.com or WhatsApp (0762000458)";

  if (storedLocally) {
    return {
      ok: true,
      deliveredVia: "recorded-locally",
      referenceId,
      message: `Your inquiry has been validated and logged for review. For immediate replies, you can also message directly via ${fallbackChannel}.`,
    };
  }

  return {
    ok: false,
    deliveredVia: "unconfigured",
    referenceId,
    message: `Email delivery provider is not configured on this server yet. Please contact directly via ${fallbackChannel}.`,
  };
}
