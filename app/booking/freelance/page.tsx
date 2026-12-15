import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { FreelanceDirectConnect } from "@/components/booking/DirectInquiryCards";
import { BilingualSubpageHeader } from "@/components/ui/BilingualSubpageHeader";

export const metadata: Metadata = {
  title: "Freelance Digital Service Request | Thangavel Thaparithan",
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
          en: "DIRECT FREELANCE SERVICE CONNECT",
          ta: "நேரடி சுயாதீன சேவைத் தொடர்பு",
        }}
        title={{
          en: "Freelance & Digital Services",
          ta: "சுயாதீன & டிஜிட்டல் சேவைகள்",
        }}
        description={{
          en: "Select your digital service category and reach out directly via WhatsApp (0759596420) or email (zynor.tta29@gmail.com) — AI-assisted projects, responsive websites, graphic design, MS Office work, or ethical formatting guidance.",
          ta: "உங்கள் டிஜிட்டல் சேவையைத் தேர்ந்தெடுத்து WhatsApp (0759596420) அல்லது மின்னஞ்சல் (zynor.tta29@gmail.com) மூலம் உடனடியாகத் தொடர்பு கொள்ளுங்கள்.",
        }}
        accent="emerald"
        icon="freelance"
      />

      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <FreelanceDirectConnect />
      </div>
    </div>
  );
}
