import type { LocalizedText } from "@/types/portfolio";

export const PROFILE = {
  fullName: "Thangavel Thaparithan",
  signature: "T. Thaparithan",
  monogram: "ZYNOR",
  personalIdentity: "Zynor",
  location: {
    en: "Batticaloa, Sri Lanka",
    ta: "மட்டக்களப்பு, இலங்கை",
  },
  email: "thaparithan29@gmail.com",
  secondaryEmail: "thaparithan2004r@gmail.com",
  phone: "+94 76 200 0458",
  whatsappNumber: "94762000458",
  whatsappUrl: "https://wa.me/94762000458",
  contacts: {
    teaching: {
      whatsappDisplay: "0762000458",
      whatsappIntl: "+94 76 200 0458",
      whatsappUrl: "https://wa.me/94762000458",
      emails: ["thaparithan2004r@gmail.com", "thaparithan29@gmail.com"] as const,
    },
    freelance: {
      whatsappDisplay: "0759596420",
      whatsappIntl: "+94 75 959 6420",
      whatsappUrl: "https://wa.me/94759596420",
      email: "zynor.tta29@gmail.com",
    },
  },
  socials: {
    github: "https://github.com/Thaparithan",
    instagram: "https://www.instagram.com/_zynor.ta_?lqvp=MWl4ejFqbWd6bzA2bA==",
    x: "https://x.com/thaparithan_?s=21",
    facebook: "https://www.facebook.com/share/1NG9NP5hFL/?mibextid=wwXIfr",
  },
  githubUsername: "Thaparithan",
  githubUrl: "https://github.com/Thaparithan",
  scholarDeskUrl: "https://scholar-desk-alpha.vercel.app",
  preferredDomain: "thaparithan.com",
  profileImage: "/assets/thaparithan-portrait.jpg",
  logos: {
    darkFull: "/assets/zynor-logo-dark.png",
    lightFull: "/assets/zynor-logo-light.png",
    darkMark: "/assets/zynor-mark-dark.png",
    lightMark: "/assets/zynor-mark-light.png",
  },
  cvPath: "/assets/Thangavel-Thaparithan-CV.pdf",
  languages: [
    {
      name: { en: "Tamil", ta: "தமிழ்" },
      level: { en: "Native", ta: "தாய்மொழி" },
    },
    {
      name: { en: "English", ta: "ஆங்கிலம்" },
      level: { en: "Good Working Proficiency", ta: "நல்ல தொழில்முறை திறன்" },
    },
  ],
  headline: {
    en: "Software Engineer · Full-Stack Web, Android & Applied AI",
    ta: "மென்பொருள் பொறியாளர் · Full-Stack வலை, Android & AI",
  } satisfies LocalizedText,
  heroTagline: {
    en: "I build offline-first Android apps, full-stack web platforms, and practical AI tools.",
    ta: "இணையமில்லா Android செயலிகள், முழு-அடுக்கு வலை தளங்கள் மற்றும் நடைமுறை AI கருவிகளை உருவாக்குகிறேன்.",
  } satisfies LocalizedText,
  educationStatusBadge: {
    en: "HND in Software Engineering Completed (Waiting for Final Results)",
    ta: "மென்பொருள் பொறியியல் HND நிறைவு (இறுதி முடிவுகள் எதிர்பார்ப்பு)",
  } satisfies LocalizedText,
  availability: {
    en: "Open to Software Engineering Internships, Junior Developer Roles, and Freelance Projects",
    ta: "மென்பொருள் பொறியியல் பயிற்சி, இளநிலை உருவாக்குநர் பணிகள் மற்றும் சுயாதீன திட்டங்களுக்குத் தயார்",
  } satisfies LocalizedText,
  introduction: {
    en: "I completed my Pearson UK HND in Software Engineering at ESOFT Metro Campus and am waiting for final official results. Under ZYNOR CREATION, I ship Dockerized AI web apps, offline-first Kotlin/Compose Android software, and quantitative data research published openly on GitHub.",
    ta: "ESOFT Metro Campus-இல் Pearson UK மென்பொருள் பொறியியல் HND பாடநெறியை நிறைவு செய்து, இறுதி முடிவுகளுக்காகக் காத்திருக்கிறேன். ZYNOR CREATION கீழ் Docker AI வலை செயலிகள், Kotlin/Compose Android செயலிகள் மற்றும் தரவு ஆராய்ச்சித் திட்டங்களை உருவாக்கி GitHub-இல் வெளியிடுகிறேன்.",
  } satisfies LocalizedText,
  roles: [
    {
      en: "Full-Stack Software Engineer",
      ta: "முழு-அடுக்கு மென்பொருள் பொறியாளர்",
    },
    {
      en: "Android Developer (Kotlin & Compose)",
      ta: "Android உருவாக்குநர் (Kotlin & Compose)",
    },
    {
      en: "Applied AI Tool Builder",
      ta: "நடைமுறை AI கருவி உருவாக்குநர்",
    },
    {
      en: "Data Analytics & Research Practitioner",
      ta: "தரவுப் பகுப்பாய்வு & ஆராய்ச்சியாளர்",
    },
  ] satisfies LocalizedText[],
  trustBar: [
    {
      code: "HND",
      label: {
        en: "HND Completed",
        ta: "HND நிறைவடைந்தது",
      },
      sub: {
        en: "Pearson UK · Waiting for Final Results",
        ta: "Pearson UK · இறுதி முடிவுகள் எதிர்பார்ப்பு",
      },
    },
    {
      code: "SHIPPED",
      label: {
        en: "ZYNOR Software Builds",
        ta: "ZYNOR மென்பொருள் படைப்புகள்",
      },
      sub: {
        en: "ZYNOR-humanize · Z-editz · Z Scan · Z-EXAM",
        ta: "ZYNOR-humanize · Z-editz · Z Scan · Z-EXAM",
      },
    },
    {
      code: "GITHUB",
      label: {
        en: "Open Source Code",
        ta: "GitHub திறந்த மூலம்",
      },
      sub: {
        en: "github.com/Thaparithan",
        ta: "github.com/Thaparithan",
      },
    },
    {
      code: "TEACHING",
      label: {
        en: "ICT & Maths Tutor",
        ta: "ICT & கணித ஆசிரியர்",
      },
      sub: {
        en: "School, University & Tamil Learners",
        ta: "பாடசாலை, பல்கலைக்கழகம் & தமிழ் மாணவர்கள்",
      },
    },
  ],
  aboutStory: {
    p1: {
      en: "Based in Batticaloa, Sri Lanka, I completed my Pearson UK HND in Software Engineering at ESOFT Metro Campus (final official results awaited) and build practical software independently under Zynor.",
      ta: "இலங்கையின் மட்டக்களப்பைச் சேர்ந்த நான், ESOFT Metro Campus-இல் Pearson UK மென்பொருள் பொறியியல் HND பாடநெறியை நிறைவு செய்துள்ளேன் (இறுதி முடிவுகள் எதிர்பார்ப்பு), மேலும் Zynor அடையாளத்தின் கீழ் நடைமுறை மென்பொருட்களை உருவாக்குகிறேன்.",
    },
    p2: {
      en: "My engineering work covers native Android apps (Kotlin, Jetpack Compose, CameraX, Room), full-stack TypeScript and Python systems, Gemini AI workflows, Power BI dashboards, and SPSS statistical analysis. Outside software builds, I teach ICT and Mathematics to school, university, and international Tamil learners by studying their full course notes first, co-manage Scholar Desk with a friend, and publish children's workbooks under zynor kids.",
      ta: "Kotlin, Jetpack Compose, CameraX, Room கொண்ட Android செயலிகள், TypeScript மற்றும் Python முழு-அடுக்கு அமைப்புகள், Gemini AI கருவிகள், Power BI மற்றும் IBM SPSS தரவுப் பகுப்பாய்வு ஆகியவை எனது முதன்மைப் பணிகள். இதனுடன் மாணவர்களின் முழு பாடக் குறிப்புகளையும் படித்து அவர்களுக்கு ஏற்ற வகையில் ICT & கணிதம் கற்பித்தல், நண்பருடன் Scholar Desk நிர்வகித்தல் மற்றும் zynor kids நூல் உருவாக்கம் ஆகியவற்றிலும் ஈடுபடுகிறேன்.",
    },
  },
  interests: [
    { en: "Offline-First Architecture", ta: "இணையமில்லா (Offline-First) கட்டமைப்பு" },
    { en: "Android & Kotlin", ta: "Android & Kotlin" },
    { en: "Applied AI Pipelines", ta: "நடைமுறை AI பணிப்பாய்வுகள்" },
    { en: "Data Science & Analytics", ta: "தரவு அறிவியல் & பகுப்பாய்வு" },
    { en: "Full-Stack Web Systems", ta: "Full-Stack வலை அமைப்புகள்" },
    { en: "Technical Teaching", ta: "தொழில்நுட்பக் கற்பித்தல்" },
  ] satisfies LocalizedText[],
  brands: {
    zynorCreation: {
      name: "ZYNOR CREATION",
      status: {
        en: "Current Engineering Practice",
        ta: "தற்போதைய உருவாக்கப் பணி",
      },
      summary: {
        en: "My active independent development handle where I build Android apps, web platforms, AI utilities, and data projects and publish source code on GitHub.",
        ta: "Android செயலிகள், வலை தளங்கள், AI கருவிகள் மற்றும் தரவுத் திட்டங்களை உருவாக்கி GitHub-இல் வெளியிடும் எனது சுயாதீன மென்பொருள் உருவாக்க அடையாளம்.",
      },
      domains: [
        { en: "Android Apps", ta: "Android செயலிகள்" },
        { en: "Web Platforms", ta: "வலை தளங்கள்" },
        { en: "AI Tools", ta: "AI கருவிகள்" },
        { en: "Desktop Utilities", ta: "கணினிப் பயன்பாடுகள்" },
        { en: "Data Analytics", ta: "தரவுப் பகுப்பாய்வு" },
      ] satisfies LocalizedText[],
    },
    zynorTech: {
      name: "ZYNOR TECH",
      status: {
        en: "Planned Future Company · Dubai",
        ta: "எதிர்கால நிறுவன இலக்கு · துபாய்",
      },
      summary: {
        en: "My long-term goal after postgraduate study: founding a software engineering and AI company based in Dubai focused on dependable products across web, mobile, cloud, data, and security.",
        ta: "உயர்கல்விக்குப் பின்னர் துபாயைத் தலைமையிடமாகக் கொண்டு மென்பொருள் பொறியியல், AI, தரவு அறிவியல், மேகக்கணிமை மற்றும் பாதுகாப்புத் தீர்வுகளை உருவாக்கும் நிறுவனத்தை நிறுவுவது எனது நீண்டகால இலக்கு.",
      },
      plannedDomains: [
        { en: "Software Engineering", ta: "மென்பொருள் பொறியியல்" },
        { en: "Web & Mobile", ta: "வலை & மொபைல்" },
        { en: "AI & Data Science", ta: "AI & தரவு அறிவியல்" },
        { en: "Cybersecurity", ta: "இணையப் பாதுகாப்பு" },
        { en: "Cloud & SaaS", ta: "Cloud & SaaS" },
      ] satisfies LocalizedText[],
    },
  },
} as const;
