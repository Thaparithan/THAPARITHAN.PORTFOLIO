import type {
  AchievementItem,
  EducationItem,
  LeadershipItem,
  LocalizedText,
} from "@/types/portfolio";

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "hnd-se",
    title: {
      en: "Higher National Diploma (HND) in Software Engineering",
      ta: "மென்பொருள் பொறியியலில் உயர் தேசிய பட்டயம் (HND)",
    },
    institution: {
      en: "ESOFT Metro Campus",
      ta: "ESOFT Metro Campus",
    },
    awardingBody: {
      en: "Awarding Body: Pearson UK",
      ta: "வழங்கும் அமைப்பு: Pearson UK",
    },
    period: {
      en: "All 16 Modules & Examinations Completed",
      ta: "அனைத்து 16 பாடத்தொகுதிகள் & தேர்வுகள் நிறைவு",
    },
    statusBadge: {
      en: "16/16 MODULES COMPLETED — FINAL RESULTS AWAITED",
      ta: "16/16 பாடத்தொகுதிகள் நிறைவடைந்தன — இறுதி முடிவுகள் எதிர்பார்க்கப்படுகின்றன",
    },
    statusType: "completed-awaited",
    details: [
      {
        en: "Successfully completed all 16 academic modules, coursework assessments, and examinations required under the Pearson UK HND in Software Engineering curriculum.",
        ta: "Pearson UK மென்பொருள் பொறியியல் HND பாடத்திட்டத்தின் அனைத்து 16 பாடத்தொகுதிகள், செயல்திட்ட மதிப்பீடுகள் மற்றும் தேர்வுகள் முழுமையாக நிறைவடைந்துள்ளன.",
      },
      {
        en: "All academic requirements have been fulfilled; currently awaiting release of final official results.",
        ta: "அனைத்து கல்வித் தேவைகளும் பூர்த்தி செய்யப்பட்டு, இறுதி அதிகாரப்பூர்வ முடிவுகள் எதிர்பார்க்கப்படுகின்றன.",
      },
    ],
  },
  {
    id: "data-science-topup",
    title: {
      en: "Upcoming Data Science Top-Up Degree",
      ta: "வரவிருக்கும் தரவு அறிவியல் (Data Science) Top-Up பட்டம்",
    },
    institution: {
      en: "Planned Undergraduate Top-Up Pathway",
      ta: "திட்டமிடப்பட்ட இளங்கலை Top-Up கல்விப் பாதை",
    },
    period: {
      en: "Expected Start: February 2027",
      ta: "எதிர்பார்க்கப்படும் தொடக்கம்: பிப்ரவரி 2027",
    },
    statusBadge: {
      en: "UPCOMING ACADEMIC JOURNEY · EXPECTED FEB 2027",
      ta: "வரவிருக்கும் கல்விப் பயணம் · பிப்ரவரி 2027",
    },
    statusType: "upcoming",
    details: [
      {
        en: "Planned progression into an undergraduate Data Science top-up degree to deepen statistical modeling, analytics, and intelligent systems expertise.",
        ta: "புள்ளியியல் மாதிரியாக்கம், தரவுப் பகுப்பாய்வு மற்றும் நுண்ணறிவு அமைப்புகளில் ஆழமான நிபுணத்துவம் பெற Data Science Top-Up பட்டத்தைப் பயிலத் திட்டமிட்டுள்ளேன்.",
      },
    ],
    highlights: [
      { en: "Data Science", ta: "தரவு அறிவியல்" },
      { en: "Data Analytics", ta: "தரவுப் பகுப்பாய்வு" },
      { en: "Statistical Thinking", ta: "புள்ளியியல் சிந்தனை" },
      { en: "Data-Driven Decision Making", ta: "தரவு சார்ந்த முடிவெடுத்தல்" },
      { en: "Machine Learning", ta: "இயந்திரக் கற்றல் (ML)" },
      { en: "Intelligent Technology Systems", ta: "நுண்ணறிவு தொழில்நுட்ப அமைப்புகள்" },
    ],
  },
  {
    id: "idm-diplomas",
    title: {
      en: "Diploma in ICT & Diploma in English",
      ta: "தகவல் தொழில்நுட்பப் பட்டயம் (ICT) & ஆங்கிலப் பட்டயம்",
    },
    institution: {
      en: "IDM Achievers International Campus",
      ta: "IDM Achievers International Campus",
    },
    period: {
      en: "Dec 2024 – May 2025",
      ta: "டிசம்பர் 2024 – மே 2025",
    },
    statusBadge: {
      en: "COMPLETED",
      ta: "நிறைவடைந்தது",
    },
    statusType: "completed",
    details: [
      {
        en: "Completed dual diplomas strengthening applied ICT competency and professional English communication.",
        ta: "நடைமுறை ICT திறன்களையும் தொழில்முறை ஆங்கிலத் தொடர்பாடல் திறனையும் வலுப்படுத்திய இரட்டைப் பட்டயங்கள்.",
      },
    ],
  },
  {
    id: "moe-java-web",
    title: {
      en: "Advanced Certificate in Java Programming & Web-Based Application Developer",
      ta: "Java நிரலாக்கம் & வலை சார்ந்த செயலி உருவாக்குநர் உயர் சான்றிதழ்",
    },
    institution: {
      en: "Ministry of Education (ITDLH)",
      ta: "கல்வி அமைச்சு (ITDLH)",
    },
    period: {
      en: "2024",
      ta: "2024",
    },
    statusBadge: {
      en: "COMPLETED",
      ta: "நிறைவடைந்தது",
    },
    statusType: "completed",
    details: [
      {
        en: "Focused practical training in object-oriented Java programming and web-based software application development.",
        ta: "Java நிரலாக்கம் மற்றும் வலை சார்ந்த மென்பொருள் செயலிகள் உருவாக்கத்தில் நடைமுறை பயிற்சி.",
      },
    ],
  },
  {
    id: "gce-al",
    title: {
      en: "G.C.E. Advanced Level (Mathematics Stream)",
      ta: "க.பொ.த. உயர்தரம் (கணிதப் பிரிவு)",
    },
    institution: {
      en: "BT/Shivananda National School, Batticaloa",
      ta: "மட்/சிவானந்தா தேசிய பாடசாலை, மட்டக்களப்பு",
    },
    period: {
      en: "2023 / 2024",
      ta: "2023 / 2024",
    },
    statusBadge: {
      en: "COMPLETED",
      ta: "நிறைவடைந்தது",
    },
    statusType: "completed",
    details: [
      {
        en: "Completed G.C.E. A/L studies in the Physical Science / Mathematics stream, building analytical problem-solving discipline.",
        ta: "கணிதப் பிரிவில் உயர்தரக் கல்வியை நிறைவு செய்து பகுப்பாய்வு மற்றும் சிக்கல் தீர்க்கும் திறனை வளர்த்தேன்.",
      },
    ],
  },
  {
    id: "gce-ol",
    title: {
      en: "G.C.E. Ordinary Level (3A, 5B, 1C)",
      ta: "க.பொ.த. சாதாரண தரம் (3A, 5B, 1C)",
    },
    institution: {
      en: "BT/Shivananda National School, Batticaloa",
      ta: "மட்/சிவானந்தா தேசிய பாடசாலை, மட்டக்களப்பு",
    },
    period: {
      en: "2020 / 2021",
      ta: "2020 / 2021",
    },
    statusBadge: {
      en: "3A · 5B · 1C",
      ta: "3A · 5B · 1C",
    },
    statusType: "completed",
    details: [
      {
        en: "Achieved strong academic performance across core subjects at BT/Shivananda National School, Batticaloa.",
        ta: "மட்/சிவானந்தா தேசிய பாடசாலையில் முதன்மைப் பாடங்களில் சிறந்த தேர்ச்சி பெற்றேன்.",
      },
    ],
  },
];

export const ACADEMIC_VISION_STEPS: { step: string; label: LocalizedText; note: LocalizedText }[] = [
  {
    step: "01",
    label: { en: "Data Science Top-Up", ta: "Data Science Top-Up பட்டம்" },
    note: { en: "Expected Feb 2027 (Planned)", ta: "பிப்ரவரி 2027 (திட்டமிடல்)" },
  },
  {
    step: "02",
    label: { en: "Further Postgraduate Education", ta: "மேற்படிப்பு & ஆராய்ச்சி" },
    note: { en: "Future Academic Goal", ta: "எதிர்கால கல்வி இலக்கு" },
  },
  {
    step: "03",
    label: { en: "Master's Degree", ta: "முதுகலைப் பட்டம் (Master's)" },
    note: { en: "International Study Ambition", ta: "சர்வதேச உயர்கல்வி கனவு" },
  },
  {
    step: "04",
    label: { en: "PhD", ta: "முனைவர் பட்டம் (PhD)" },
    note: { en: "Ultimate Research Aspiration", ta: "உச்ச ஆராய்ச்சி இலக்கு" },
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: "idm-vice-secretary",
    role: {
      en: "Vice Secretary — Student Council",
      ta: "உப செயலாளர் — மாணவர் பேரவை",
    },
    institution: {
      en: "IDM Achievers International Campus",
      ta: "IDM Achievers International Campus",
    },
    description: {
      en: "Coordinated student council communications, organized academic and campus initiatives, and represented student peers responsibly.",
      ta: "மாணவர் பேரவைத் தொடர்பாடல், வளாக நிகழ்வுகளை ஒருங்கிணைத்தல் மற்றும் மாணவர் பிரதிநிதித்துவப் பொறுப்புகளை நிறைவேற்றினேன்.",
    },
  },
  {
    id: "school-prefect",
    role: {
      en: "School Prefect",
      ta: "பாடசாலை மாணவர் தலைவர் (Prefect)",
    },
    institution: {
      en: "BT/Shivananda National School, Batticaloa",
      ta: "மட்/சிவானந்தா தேசிய பாடசாலை, மட்டக்களப்பு",
    },
    description: {
      en: "Upheld school discipline, supported student coordination, and led peer teams during school events and assemblies.",
      ta: "பாடசாலை ஒழுக்கம், மாணவர் ஒருங்கிணைப்பு மற்றும் பாடசாலை நிகழ்வுகளில் தலைமைத்துவப் பங்களிப்பு வழங்கினேன்.",
    },
  },
];

export const ACHIEVEMENT_ITEMS: AchievementItem[] = [
  {
    id: "icbt-quiz",
    title: {
      en: "2nd Place — IT Quiz Competition",
      ta: "2ஆம் இடம் — IT வினாடி வினா போட்டி",
    },
    issuer: {
      en: "ICBT Campus",
      ta: "ICBT வளாகம்",
    },
    date: "May 2023",
    category: {
      en: "Technology Competition",
      ta: "தொழில்நுட்பப் போட்டி",
    },
    accent: "cyan",
  },
  {
    id: "moe-web-dev",
    title: {
      en: "Web Application Development Achievement",
      ta: "வலை செயலி உருவாக்க சாதனை",
    },
    issuer: {
      en: "Ministry of Education",
      ta: "கல்வி அமைச்சு",
    },
    date: "Nov 2023",
    category: {
      en: "Software Engineering",
      ta: "மென்பொருள் பொறியியல்",
    },
    accent: "violet",
  },
  {
    id: "national-music",
    title: {
      en: "3rd Place — National Level Music Competition",
      ta: "3ஆம் இடம் — தேசிய மட்ட இசைப் போட்டி",
    },
    issuer: {
      en: "National Level Recognition",
      ta: "தேசிய மட்ட அங்கீகாரம்",
    },
    date: "2021",
    category: {
      en: "Creative Arts",
      ta: "படைப்புக் கலை",
    },
    accent: "emerald",
  },
];
