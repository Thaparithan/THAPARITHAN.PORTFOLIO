import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { TeachingDirectConnect } from "@/components/booking/DirectInquiryCards";
import { BilingualSubpageHeader } from "@/components/ui/BilingualSubpageHeader";

export const metadata: Metadata = {
  title: "Teaching & Tutoring Inquiry",
  description:
    "Connect directly via WhatsApp (0762000458) or email for ICT (Grade 6–A/L), Mathematics (Grade 6–11), University ICT, Open University ICT Skills Development, and International Tamil ICT tutoring.",
  alternates: {
    canonical: `${getSiteUrl()}/booking/teaching`,
  },
};

export default function TeachingBookingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <BilingualSubpageHeader
        backHref="/#booking"
        backLabel={{ en: "Back to Portfolio", ta: "முகப்புக்குத் திரும்புக" }}
        switchHref="/booking/freelance"
        switchLabel={{
          en: "Switch to Freelance Services →",
          ta: "சுயாதீன சேவைகளுக்குச் செல்க →",
        }}
        eyebrow={{
          en: "Teaching Inquiry",
          ta: "கற்பித்தல் விசாரணை",
        }}
        title={{
          en: "Teaching & Tutoring",
          ta: "கற்பித்தல் & பயிற்சி",
        }}
        description={{
          en: "Pick a subject track to open a pre-filled WhatsApp (0762000458) or email draft — covering school ICT & Maths, university ICT, international Tamil classes, or notes-based lessons.",
          ta: "உங்கள் பாடப் பிரிவைத் தேர்ந்தெடுத்து WhatsApp (0762000458) அல்லது மின்னஞ்சல் வரைவைத் திறக்கவும்.",
        }}
        accent="violet"
        icon="teaching"
      />

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7">
        <TeachingDirectConnect />
      </div>
    </div>
  );
}
