import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/profile";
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
          en: "Inquire about ICT (Grade 6–A/L), Mathematics (Grade 6–11), State University & Open University ICT subjects, International Tamil-medium ICT classes, or share your full subject notes for tailored doubt-clearing lessons.",
          ta: "பாடசாலை ICT (தரம் 6–A/L), கணிதம் (தரம் 6–11), அரசு & திறந்த பல்கலைக்கழக ICT பாடங்கள், வெளிநாட்டுத் தமிழ் மாணவர் ICT வகுப்புகள் அல்லது உங்கள் குறிப்புகளைப் பகிர்ந்து தனிப்பயன் விளக்கங்களைப் பெற விசாரிக்கவும்.",
        }}
        accent="violet"
        icon="teaching"
      />

      {/* Dedicated Teaching Direct Contact Strip */}
      <div className="glass-panel mb-6 flex flex-wrap items-center gap-3 rounded-2xl p-4 sm:px-6 text-xs">
        <a
          href={PROFILE.contacts.teaching.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 font-mono font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
        >
          <MessageCircle className="h-4 w-4 text-[#10B981]" />
          WhatsApp: {PROFILE.contacts.teaching.whatsappDisplay}
        </a>
        {PROFILE.contacts.teaching.emails.map((email) => (
          <a
            key={email}
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-4 py-2 font-mono text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
          >
            <Mail className="h-4 w-4 text-[#00E5FF]" />
            {email}
          </a>
        ))}
      </div>

      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <TeachingBookingForm />
      </div>
    </div>
  );
}
