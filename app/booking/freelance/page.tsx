import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { FreelanceRequestForm } from "@/components/booking/BookingForms";
import { BilingualSubpageHeader } from "@/components/ui/BilingualSubpageHeader";

export const metadata: Metadata = {
  title: "Freelance Digital Service Request | Thangavel Thaparithan",
  description:
    "Request AI-assisted projects, responsive website development, logo & poster design, Word/Excel/PowerPoint services, or ethical document formatting & academic guidance.",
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
          en: "Switch to Teaching Inquiry →",
          ta: "கற்பித்தல் கோரிக்கைக்குச் செல்க →",
        }}
        eyebrow={{
          en: "FREELANCE & DIGITAL SERVICE REQUEST SYSTEM",
          ta: "சுயாதீன & டிஜிட்டல் சேவைக் கோரிக்கை அமைப்பு",
        }}
        title={{
          en: "Freelance & Digital Service Inquiry",
          ta: "சுயாதீன & டிஜிட்டல் சேவைக் கோரிக்கை",
        }}
        description={{
          en: "Request AI-assisted project development, responsive website engineering, logo & poster design, MS Office document preparation, or ethical academic formatting and presentation guidance.",
          ta: "AI உதவியுடன் திட்ட உருவாக்கம், இணையதள உருவாக்கம், சின்னம் & சுவரொட்டி வடிவமைப்பு, MS Office ஆவணத் தயாரிப்பு அல்லது நெறிமுறை கல்வி வடிவமைப்பு வழிகாட்டலுக்கு விசாரிக்கவும்.",
        }}
        accent="emerald"
        icon="freelance"
      />

      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <FreelanceRequestForm />
      </div>
    </div>
  );
}
