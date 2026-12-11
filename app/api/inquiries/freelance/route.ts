import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { FREELANCE_SERVICE_OPTIONS } from "@/data/booking";
import { checkRateLimit, deliverInquiryEmail } from "@/lib/email";

const validServiceIds = FREELANCE_SERVICE_OPTIONS.map((o) => o.id);

const freelanceInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name or organization.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(6, "Please provide a phone or WhatsApp number.").max(40),
  serviceType: z.string().refine((val) => validServiceIds.includes(val), {
    message: "Please select a valid freelance service type.",
  }),
  deadline: z.string().trim().max(120).optional().default(""),
  budget: z.string().trim().max(120).optional().default(""),
  details: z
    .string()
    .trim()
    .min(10, "Please describe your project requirements (at least 10 characters).")
    .max(3500),
  academicEthicsAccepted: z.literal(true, {
    errorMap: () => ({
      message:
        "Please acknowledge the ethical academic support policy before submitting your request.",
    }),
  }),
  website: z.string().max(100).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (!checkRateLimit(`freelance:${ip}`)) {
      return NextResponse.json(
        { ok: false, error: "Too many inquiry attempts. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = freelanceInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid service request input." },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: "SPAM-FILTERED",
        bookingStatus: "inquiry-only",
        message: "Thank you for your request.",
      });
    }

    const serviceObj = FREELANCE_SERVICE_OPTIONS.find((o) => o.id === parsed.data.serviceType);
    const serviceLabel = serviceObj ? serviceObj.label.en : parsed.data.serviceType;

    const result = await deliverInquiryEmail({
      kind: "freelance-inquiry",
      subject: `[Freelance Service Request] ${serviceLabel} — ${parsed.data.name}`,
      replyTo: parsed.data.email,
      senderName: parsed.data.name,
      fields: {
        "Request Status": "PENDING REVIEW (Not Auto-Confirmed)",
        "Client Name": parsed.data.name,
        Email: parsed.data.email,
        "Phone / WhatsApp": parsed.data.phone,
        "Service Category": serviceLabel,
        "Target Timeline": parsed.data.deadline || "Not specified",
        "Estimated Budget / Scope": parsed.data.budget || "Not specified",
        "Ethical Academic Policy Acknowledged": "Yes",
        "Project Requirements": parsed.data.details,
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
      { ok: false, error: "Unexpected error submitting your freelance service request." },
      { status: 500 }
    );
  }
}
