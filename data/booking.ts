import type { FreelanceServiceOption, TeachingBookingOption } from "@/types/portfolio";

export const TEACHING_BOOKING_OPTIONS: TeachingBookingOption[] = [
  {
    id: "ict-school",
    label: {
      en: "ICT — Grade 6 to A/L",
      ta: "தகவல் தொழில்நுட்பம் (ICT) — தரம் 6 முதல் உயர்தரம் வரை",
    },
    level: { en: "School Level", ta: "பாடசாலை நிலை" },
  },
  {
    id: "math-school",
    label: {
      en: "Mathematics — Grade 6 to Grade 11",
      ta: "கணிதம் — தரம் 6 முதல் தரம் 11 வரை",
    },
    level: { en: "School Level", ta: "பாடசாலை நிலை" },
  },
  {
    id: "university-ict",
    label: {
      en: "University ICT (Semester Subjects)",
      ta: "பல்கலைக்கழக ICT (பருவப் பாடங்கள்)",
    },
    level: { en: "State University", ta: "அரசுப் பல்கலைக்கழகம்" },
  },
  {
    id: "open-university-ict",
    label: {
      en: "Open University ICT Skills Development",
      ta: "திறந்த பல்கலைக்கழக ICT திறன் மேம்பாடு",
    },
    level: { en: "Open University", ta: "திறந்த பல்கலைக்கழகம்" },
  },
  {
    id: "international-tamil-ict",
    label: {
      en: "International Tamil ICT Tutoring",
      ta: "சர்வதேச தமிழ் மொழி ICT கற்பித்தல்",
    },
    level: { en: "Global / Remote", ta: "வெளிநாட்டு மாணவர்கள்" },
  },
  {
    id: "other-subject",
    label: {
      en: "Special Subject / Doubt From Your Notes",
      ta: "சிறப்புப் பாடம் / உங்கள் குறிப்புகளில் உள்ள சந்தேகம்",
    },
    level: { en: "Notes-Tailored Support", ta: "குறிப்புகள் வழி தனிப்பயன் ஆதரவு" },
  },
];

export const FREELANCE_SERVICE_OPTIONS: FreelanceServiceOption[] = [
  {
    id: "ai-assisted-projects",
    label: {
      en: "AI-Assisted Projects",
      ta: "AI உதவியுடன் திட்ட உருவாக்கம்",
    },
    description: {
      en: "Applied AI workflows, tool integration, and productivity automation.",
      ta: "நடைமுறை AI பணிப்பாய்வுகள் மற்றும் கருவி ஒருங்கிணைப்பு.",
    },
  },
  {
    id: "website-development",
    label: {
      en: "Website Development",
      ta: "இணையதள உருவாக்கம்",
    },
    description: {
      en: "Responsive business sites, portfolios, and modern web applications.",
      ta: "நவீன வணிக இணையதளங்கள் மற்றும் வலை செயலிகள்.",
    },
  },
  {
    id: "logo-poster-design",
    label: {
      en: "Logo & Poster Design",
      ta: "சின்னம் (Logo) & சுவரொட்டி வடிவமைப்பு",
    },
    description: {
      en: "Brand identity marks, promotional posters, and clean visual graphics.",
      ta: "அடையாளச் சின்னங்கள், சுவரொட்டிகள் மற்றும் காட்சி வடிவமைப்புகள்.",
    },
  },
  {
    id: "office-suite-services",
    label: {
      en: "Word, Excel & PowerPoint Services",
      ta: "Word, Excel & PowerPoint சேவைகள்",
    },
    description: {
      en: "Structured documents, spreadsheet organization, and polished decks.",
      ta: "நேர்த்தியான ஆவணங்கள், விரிதாள்கள் மற்றும் விளக்கக்காட்சிகள்.",
    },
  },
  {
    id: "document-formatting",
    label: {
      en: "Document Formatting & Academic Guidance",
      ta: "ஆவண வடிவமைப்பு & கல்வி வழிகாட்டல்",
    },
    description: {
      en: "Ethical formatting, research organization, and presentation preparation.",
      ta: "நெறிமுறையான ஆவண வடிவமைப்பு, ஆராய்ச்சி ஒழுங்கமைப்பு & வழிகாட்டல்.",
    },
  },
  {
    id: "other-digital-services",
    label: {
      en: "Other Digital Services",
      ta: "பிற டிஜிட்டல் சேவைகள்",
    },
    description: {
      en: "Custom digital productivity solutions or technical support inquiries.",
      ta: "தனிப்பயன் டிஜிட்டல் தீர்வுகள் மற்றும் தொழில்நுட்ப ஆதரவு.",
    },
  },
];
