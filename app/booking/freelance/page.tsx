import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { FreelanceDirectConnect } from "@/components/booking/DirectInquiryCards";
import { BilingualSubpageHeader } from "@/components/ui/BilingualSubpageHeader";

export const metadata: Metadata = {
  title: "Freelance Digital Service Request",
  description:
    "Connect directly via WhatsApp (0759596420) or email (zynor.tta29@gmail.com) for AI-assisted projects, website development, logo & poster design, Word/Excel/PowerPoint services, or ethical document formatting.",
  alternates: {
    canonical: `${getSiteUrl()}/booking/freelance`,
  },
};

export default function FreelanceBookingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <BilingualSubpageHeader
        backHref="/#booking"
        backLabel={{ en: "Back to Portfolio", ta: "முகப்புக்குத் திரும்புக" }}
        switchHref="/booking/teaching"
        switchLabel={{
          en: "Switch to Teaching Booking →",
          ta: "கற்பித்தல் முன்பதிவுக்குச் செல்க →",
        }}
        eyebrow={{
          en: "Freelance Inquiry",
          ta: "சுயாதீன சேவை விசாரணை",
        }}
        title={{
          en: "Freelance & Digital Services",
          ta: "சுயாதீன & டிஜிட்டல் சேவைகள்",
        }}
        description={{
          en: "Pick a service category to open a pre-filled WhatsApp (0759596420) or email (zynor.tta29@gmail.com) draft — websites, AI-assisted tools, graphics, MS Office work, or document formatting.",
          ta: "உங்கள் சேவைப் பிரிவைத் தேர்ந்தெடுத்து WhatsApp (0759596420) அல்லது மின்னஞ்சல் (zynor.tta29@gmail.com) வரைவைத் திறக்கவும்.",
        }}
        accent="emerald"
        icon="freelance"
      />

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7">
        <FreelanceDirectConnect />
      </div>
    </div>
  );
}
