import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { TeachingDirectConnect } from "@/components/booking/DirectInquiryCards";
import { BilingualSubpageHeader } from "@/components/ui/BilingualSubpageHeader";

export const metadata: Metadata = {
  title: "Teaching & Tutoring Inquiry | Thangavel Thaparithan",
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
          en: "DIRECT TEACHING BOOKING",
          ta: "நேரடி கற்பித்தல் முன்பதிவு",
        }}
        title={{
          en: "Teaching & Tutoring Booking",
          ta: "கற்பித்தல் & பயிற்சி முன்பதிவு",
        }}
        description={{
          en: "Choose your subject track and connect immediately via WhatsApp (0762000458) or email — ICT (Grade 6–A/L), Mathematics (Grade 6–11), University ICT, International Tamil classes, or sharing your full subject notes for tailored lessons.",
          ta: "உங்கள் பாடப் பிரிவைத் தேர்ந்தெடுத்து WhatsApp (0762000458) அல்லது மின்னஞ்சல் வழியாக உடனடியாகத் தொடர்பு கொள்ளுங்கள்.",
        }}
        accent="violet"
        icon="teaching"
      />

      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <TeachingDirectConnect />
      </div>
    </div>
  );
}
