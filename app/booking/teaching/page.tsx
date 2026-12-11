import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { TeachingBookingForm } from "@/components/booking/BookingForms";
import { BilingualSubpageHeader } from "@/components/ui/BilingualSubpageHeader";

export const metadata: Metadata = {
  title: "Teaching & Tutoring Inquiry | Thangavel Thaparithan",
  description:
    "Submit an independent tutoring inquiry for ICT (Grade 6–A/L), Mathematics (Grade 6–11), University ICT, Open University ICT Skills Development, and International Tamil ICT tutoring.",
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
          en: "Switch to Freelance Service Request →",
          ta: "சுயாதீன சேவைக் கோரிக்கைக்குச் செல்க →",
        }}
        eyebrow={{
          en: "INDEPENDENT TEACHING INQUIRY SYSTEM",
          ta: "சுயாதீன கற்பித்தல் கோரிக்கை அமைப்பு",
        }}
        title={{
          en: "Teaching & Tutoring Booking Inquiry",
          ta: "கற்பித்தல் & பயிற்சி முன்பதிவு கோரிக்கை",
        }}
        description={{
          en: "Inquire about ICT (Grade 6–A/L), Mathematics (Grade 6–11), State University & Open University ICT subjects, International Tamil-medium ICT classes, or research-prepared multidisciplinary topics.",
          ta: "பாடசாலை ICT (தரம் 6–A/L), கணிதம் (தரம் 6–11), அரசு & திறந்த பல்கலைக்கழக ICT பாடங்கள், வெளிநாட்டுத் தமிழ் மாணவர் ICT வகுப்புகள் அல்லது பிற பாடங்களுக்கு விசாரிக்கவும்.",
        }}
        accent="violet"
        icon="teaching"
      />

      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <TeachingBookingForm />
      </div>
    </div>
  );
}
