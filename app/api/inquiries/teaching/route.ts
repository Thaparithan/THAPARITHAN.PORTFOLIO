import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { TEACHING_BOOKING_OPTIONS } from "@/data/booking";
import { checkRateLimit, deliverInquiryEmail } from "@/lib/email";

const validCategoryIds = TEACHING_BOOKING_OPTIONS.map((o) => o.id);

const teachingInquirySchema = z.object({
  name: z.string().trim().min(2, "Please provide the student or parent name.").max(120),
  email: z.string().trim().email("Please provide a valid email address.").max(160),
  phone: z.string().trim().min(6, "Please provide a phone or WhatsApp number.").max(40),
  category: z.string().refine((val) => validCategoryIds.includes(val), {
    message: "Please select a valid subject category.",
  }),
  medium: z.string().trim().max(60).default("English"),
  location: z.string().trim().max(120).optional().default(""),
  schedule: z.string().trim().max(160).optional().default(""),
  details: z
    .string()
    .trim()
    .min(10, "Please share a brief description of your grade, topics, or learning goals.")
    .max(3000),
  website: z.string().max(100).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (!checkRateLimit(`teaching:${ip}`)) {
      return NextResponse.json(
        { ok: false, error: "Too many inquiry attempts. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = teachingInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid teaching inquiry input." },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: "SPAM-FILTERED",
        bookingStatus: "inquiry-only",
        message: "Thank you for your inquiry.",
      });
    }

    const categoryObj = TEACHING_BOOKING_OPTIONS.find((o) => o.id === parsed.data.category);
    const categoryLabel = categoryObj ? categoryObj.label.en : parsed.data.category;

    const result = await deliverInquiryEmail({
      kind: "teaching-inquiry",
      subject: `[Teaching Inquiry] ${categoryLabel} — ${parsed.data.name}`,
      replyTo: parsed.data.email,
      senderName: parsed.data.name,
      fields: {
        "Inquiry Status": "PENDING REVIEW (Not Auto-Confirmed)",
        "Student / Parent Name": parsed.data.name,
        Email: parsed.data.email,
        "Phone / WhatsApp": parsed.data.phone,
        "Subject Track": categoryLabel,
        "Preferred Language Medium": parsed.data.medium,
        "Location / Timezone": parsed.data.location || "Not specified",
        "Preferred Schedule": parsed.data.schedule || "Flexible / Not specified",
        "Topic Details & Goals": parsed.data.details,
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
      bookingStatus: "pending-review-not-confirmed",
      deliveredVia: result.deliveredVia,
      referenceId: result.referenceId,
      message: result.message,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error submitting your teaching inquiry." },
      { status: 500 }
    );
  }
}
