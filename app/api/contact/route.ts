import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, deliverInquiryEmail } from "@/lib/email";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(120),
  email: z.string().trim().email("Please provide a valid email address.").max(160),
  subject: z.string().trim().min(3, "Please enter a clear subject.").max(180),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message of at least 10 characters.")
    .max(4000),
  website: z.string().max(100).optional(), // Honeypot
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (!checkRateLimit(`contact:${ip}`)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid contact form input." },
        { status: 400 }
      );
    }

    // Silently reject honeypot spam without tipping off bots
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: "SPAM-FILTERED",
        message: "Thank you for your message.",
      });
    }

    const result = await deliverInquiryEmail({
      kind: "contact",
      subject: `[Portfolio Contact] ${parsed.data.subject}`,
      replyTo: parsed.data.email,
      senderName: parsed.data.name,
      fields: {
        Name: parsed.data.name,
        Email: parsed.data.email,
        Subject: parsed.data.subject,
        Message: parsed.data.message,
      },
    });

    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.message, referenceId: result.referenceId },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      deliveredVia: result.deliveredVia,
      referenceId: result.referenceId,
      message: result.message,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error processing your message." },
      { status: 500 }
    );
  }
}
