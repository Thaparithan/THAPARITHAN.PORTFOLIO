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
      en: "HND Completed · Waiting for Final Results",
      ta: "HND நிறைவடைந்தது · இறுதி முடிவுகள் எதிர்பார்ப்பு",
    },
    statusBadge: {
      en: "HND COMPLETED — WAITING FOR FINAL RESULTS",
      ta: "HND நிறைவடைந்தது — இறுதி முடிவுகள் எதிர்பார்க்கப்படுகின்றன",
    },
    statusType: "completed-awaited",
    details: [
      {
        en: "Completed the Pearson UK Higher National Diploma in Software Engineering at ESOFT Metro Campus, currently awaiting final official results.",
        ta: "ESOFT Metro Campus-இல் Pearson UK மென்பொருள் பொறியியல் HND பாடநெறியை நிறைவு செய்து, தற்போது இறுதி அதிகாரப்பூர்வ முடிவுகளுக்காகக் காத்திருக்கிறேன்.",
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
      en: "NEXT STEP · EXPECTED FEB 2027",
      ta: "அடுத்த கட்டம் · பிப்ரவரி 2027",
    },
    statusType: "upcoming",
    details: [
      {
        en: "Next academic step: progressing into a Data Science Top-Up degree to deepen statistical thinking, analytics, machine learning, and intelligent systems expertise before moving abroad for postgraduate studies.",
        ta: "அடுத்த கல்விப் படி: வெளிநாட்டில் முதுகலைப் பட்டத்திற்குச் செல்வதற்கு முன் Data Science Top-Up பட்டத்தின் மூலம் தரவுப் பகுப்பாய்வு மற்றும் இயந்திரக் கற்றல் நிபுணத்துவத்தை ஆழப்படுத்துதல்.",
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

export const HND_CURRICULUM_SEMESTERS: {
  semester: string;
  title: LocalizedText;
  modules: string[];
}[] = [
  {
    semester: "SEM 01",
    title: { en: "Core Engineering Foundations", ta: "பொறியியல் அடிப்படைகள்" },
    modules: [
      "Unit 01 · Programming (C# & Python)",
      "Unit 02 · Networking (Cisco Packet Tracer)",
      "Unit 03 · Professional Practice",
      "Unit 04 · Database Design & Development (SQL Server)",
    ],
  },
  {
    semester: "SEM 02",
    title: { en: "Systems, Security & Full-Stack Web", ta: "அமைப்புகள், பாதுகாப்பு & வலை உருவாக்கம்" },
    modules: [
      "Unit 05 · Security (Risk & Defense)",
      "Unit 06 · Planning a Computing Project (AI Security)",
      "Unit 09 · Software Development Life Cycle (SDLC)",
      "Unit 13 · Web Design & Development (PHP & MySQL)",
    ],
  },
  {
    semester: "SEM 03",
    title: { en: "Analytics, UX & Systems Analysis", ta: "தரவுப் பகுப்பாய்வு, UX & அமைப்புப் பகுப்பாய்வு" },
    modules: [
      "Unit 16 · Computing Research Project (Part I)",
      "Unit 17 · Business Process Support (Power BI)",
      "Unit 35 · System Analysis & Design (SAD)",
      "UIED · User Interface & Experience Design",
    ],
  },
  {
    semester: "SEM 04",
    title: { en: "Algorithms, Research & Design Patterns", ta: "வழிமுறைகள், SPSS ஆராய்ச்சி & OOP வடிவமைப்பு" },
    modules: [
      "Unit 16 · Computing Research Project (IBM SPSS + A3 Poster)",
      "Unit 18 · Discrete Mathematics (Graph & Group Theory)",
      "Unit 19 · Data Structures & Algorithms (Java LinkedList)",
      "Unit 20 · Advanced Programming Design Patterns (Python CLI)",
    ],
  },
];

export const ACADEMIC_VISION_STEPS: { step: string; label: LocalizedText; note: LocalizedText }[] = [
  {
    step: "01",
    label: { en: "Data Science Top-Up", ta: "Data Science Top-Up" },
    note: { en: "Expected Feb 2027 (Planned)", ta: "பிப்ரவரி 2027 (திட்டமிடல்)" },
  },
  {
    step: "02",
    label: { en: "Master's in Dubai", ta: "துபாயில் முதுகலைப் பட்டம் (Master's)" },
    note: { en: "International Postgraduate Goal", ta: "சர்வதேச உயர்கல்வி இலக்கு" },
  },
  {
    step: "03",
    label: { en: "PhD", ta: "முனைவர் பட்டம் (PhD)" },
    note: { en: "Ultimate Doctoral Aspiration", ta: "உச்ச ஆராய்ச்சி இலக்கு" },
  },
  {
    step: "04",
    label: { en: "ZYNOR TECH", ta: "ZYNOR TECH" },
    note: { en: "Global Tech Company · Dubai HQ", ta: "உலகளாவிய தொழில்நுட்ப நிறுவனம் · துபாய்" },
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
