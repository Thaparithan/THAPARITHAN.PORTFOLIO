import type { Project, ProjectCategory } from "@/types/portfolio";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "Android Applications",
  "Web Applications",
  "AI & Software Tools",
  "Academic Projects",
  "Data & Analytics",
];

export const TOP_THREE_SLUGS = ["zynor-humanize", "z-editz", "z-scan-pdf-maker"] as const;

export const MANUAL_PROJECTS: Project[] = [
  // =========================================================================
  // TOP 3 PRIMARY SHOWCASE HIGHLIGHTS
  // =========================================================================
  {
    slug: "z-exam",
    title: "Z-EXAM",
    tagline: {
      en: "Bilingual Examination Paper Distribution Portal (Supabase PostgreSQL + Netlify)",
      ta: "இருமொழி தேர்வு வினாத்தாள் விநியோக இணையத் தளம் (Supabase + Netlify)",
    },
    description: {
      en: "A high-speed examination paper portal built under ZYNOR CREATION using React, Vite, Supabase PostgreSQL (RLS), Storage CDN, and Netlify — organizing PDF, Word, Image, and Archive past papers across 7 bilingual Tamil/English subjects with distraction-free 1-click downloads.",
      ta: "React, Vite, Supabase PostgreSQL (RLS), Storage CDN மற்றும் Netlify கொண்டு ZYNOR CREATION கீழ் உருவாக்கப்பட்ட தேர்வு வினாத்தாள் தளம் — 7 இருமொழி பாடங்களில் PDF, Word, படங்கள் மற்றும் ZIP கோப்புகளை ஒரே கிளிக்கில் பதிவிறக்க உதவுகிறது.",
    },
    category: "Web Applications",
    technologies: [
      "React",
      "Supabase",
      "PostgreSQL (RLS)",
      "Netlify CDN",
      "Bilingual EN/TA",
      "Multi-Format Preview",
    ],
    platformBadges: ["Supabase PostgreSQL", "Netlify Edge", "7 Bilingual Streams"],
    proofHighlight: {
      en: "Supabase RLS · 7 EN/TA streams · Multi-format 1-click previews",
      ta: "Supabase RLS · 7 இருமொழி பாடங்கள் · 1-கிளிக் முன்னோட்டம்",
    },
    screenshot: "/projects/real-z-exam.jpg",
    githubUrl: "https://github.com/Thaparithan/Z-EXAM",
    repoName: "Z-EXAM",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Z-EXAM is a production-oriented examination paper distribution portal engineered for Sri Lankan school and A/L learners. Backed by Supabase PostgreSQL with Row-Level Security (RLS) and a dedicated CDN storage bucket, it pairs a distraction-free Student Portal (zero ads, instant previews) with a role-protected administrative upload panel.",
        ta: "Z-EXAM என்பது இலங்கை பாடசாலை மற்றும் A/L மாணவர்களுக்காக Supabase PostgreSQL (RLS) மற்றும் CDN சேமிப்பகத்துடன் உருவாக்கப்பட்ட நவீன தேர்வு வினாத்தாள் விநியோகத் தளமாகும். விளம்பரமில்லா மாணவர் தளத்தையும் பாதுகாப்பான நிர்வாகப் பகுதியையும் இது இணைக்கிறது.",
      },
      problem: {
        en: "Students preparing for national and term examinations lose valuable revision time hunting through scattered messaging groups, broken links, and ad-filled file hosts just to locate clean past papers.",
        ta: "தேர்வுக்குத் தயாராகும் மாணவர்கள் சிதறிய செய்திக் குழுக்களிலும் விளம்பரத் தளங்களிலும் பழைய வினாத்தாள்களைத் தேடுவதில் மதிப்புமிக்க நேரத்தை இழக்கிறார்கள்.",
      },
      objectives: [
        {
          en: "Deliver 1-click instant downloads and in-browser previews across PDF, Word, Image, and Archive formats.",
          ta: "PDF, Word, படங்கள் மற்றும் ZIP வடிவங்களில் உடனடிப் பார்வை மற்றும் ஒரே கிளிக் பதிவிறக்கத்தை வழங்குதல்.",
        },
        {
          en: "Organize papers across 7 bilingual Tamil/English streams (ICT, Commerce, Tamil, History, Maths, Science, A/L) by year and term.",
          ta: "7 இருமொழிப் பாடங்களில் (ICT, வணிகம், தமிழ், வரலாறு, கணிதம், விஞ்ஞானம், A/L) ஆண்டு மற்றும் தவணை வாரியாக ஒழுங்கமைத்தல்.",
        },
        {
          en: "Secure administrative uploads using Supabase Auth, PostgreSQL Row-Level Security (RLS), and zero exposed admin UI clutter for students.",
          ta: "Supabase Auth மற்றும் PostgreSQL RLS மூலம் பாதுகாப்பான நிர்வாகப் பதிவேற்றங்களை உறுதிசெய்தல்.",
        },
      ],
      features: [
        {
          en: "7 Bilingual Streams: ICT, Commerce, Tamil, History, Maths, Science, and G.C.E. A/L.",
          ta: "7 இருமொழி பாடப் பிரிவுகள்: ICT, வணிகம், தமிழ், வரலாறு, கணிதம், விஞ்ஞானம் & உயர்தரம் (A/L).",
        },
        {
          en: "Multi-format viewer supporting high-res in-browser PDF modals, Image lightboxes, DOCX badges, and ZIP/RAR/7z archives.",
          ta: "PDF நேரடிப் பார்வை, படக் காட்சி, DOCX மற்றும் ZIP/RAR/7z தொகுப்புகளுக்கான முழு ஆதரவு.",
        },
        {
          en: "Fast client-side filtering by subject, examination year (2020–2026), and paper category (Term 1/2/3, Model, Past, Seminar).",
          ta: "பாடம், ஆண்டு (2020–2026) மற்றும் தவணை/மாதிரி வினாத்தாள் வகைகளின்படி அதிவேக வடிகட்டல்.",
        },
        {
          en: "Supabase PostgreSQL + Storage CDN architecture with SEO sitemap and automated search-engine indexing scripts.",
          ta: "Supabase PostgreSQL + Storage CDN கட்டமைப்பு மற்றும் SEO sitemap ஒருங்கிணைப்பு.",
        },
      ],
      techStack: [
        { layer: "Frontend", items: ["React", "Vite", "JavaScript", "CSS3", "Bilingual EN/TA"] },
        { layer: "Backend & Data", items: ["Supabase Auth", "PostgreSQL", "Row-Level Security (RLS)", "Supabase Storage"] },
        { layer: "Deployment & SEO", items: ["Netlify Edge SPA", "Sitemap.xml", "Search Engine Ping Script"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Schema & RLS Architecture", ta: "தரவுத்தள & RLS கட்டமைப்பு" },
          summary: {
            en: "Engineered normalized PostgreSQL curriculum migrations and strict Row-Level Security policies protecting admin mutations while permitting fast public reads.",
            ta: "மாணவர்களுக்கு வேகமான அணுகலையும் நிர்வாகப் பதிவேற்றங்களுக்குக் கடுமையான பாதுகாப்பையும் வழங்கும் PostgreSQL RLS அமைப்பு உருவாக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Distraction-Free Student UX", ta: "தடையற்ற மாணவர் இடைமுகம்" },
          summary: {
            en: "Built multi-format preview modals and zero-ad bilingual filtering so students reach target papers in seconds.",
            ta: "விளம்பரங்கள் இன்றி வினாத்தாள்களைச் சில விநாடிகளில் அணுகும் இருமொழி இடைமுகம் வடிவமைக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "CDN Delivery & SEO Indexing", ta: "CDN விநியோகம் & SEO" },
          summary: {
            en: "Deployed to Netlify with SPA redirect rules, PWA webmanifest, and search-engine ping utilities.",
            ta: "Netlify Edge வழியாக SPA வழிமாற்றல்கள் மற்றும் SEO கருவிகளுடன் வெளியிடப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Supporting diverse Sri Lankan teacher file formats (PDF, Word, scanned JPEGs, zipped bundles) seamlessly on mobile networks.",
          ta: "ஆசிரியர்கள் பகிரும் பல்வேறு கோப்பு வடிவங்களை (PDF, Word, படங்கள், ZIP) மொபைல் இணைப்பில் தடையின்றி வழங்குவது.",
        },
      ],
      solutions: [
        {
          en: "Implemented format-aware preview handlers backed by Supabase Storage CDN and clean client-side filtering.",
          ta: "Supabase Storage CDN-உடன் ஒவ்வொரு கோப்பு வடிவத்திற்கும் தனிப்பயன் முன்னோட்டக் கூறுகளை உருவாக்கினேன்.",
        },
      ],
    },
  },
  {
    slug: "z-scan-pdf-maker",
    title: "Z Scan: PDF Maker",
    tagline: {
      en: "v2.0.0 Offline Android Document Scanner, Image Enhancer & Dual-Engine PDF Studio",
      ta: "v2.0.0 இணையமில்லா Android ஆவண ஸ்கேனர், பட மேம்பாடு & PDF உருவாக்கி",
    },
    description: {
      en: "A 100% offline-first native Android application built with Kotlin, Jetpack Compose, CameraX, and Room Database — featuring real-time stability auto-capture, a 5-mode document enhancement pipeline, dual ISO 32000-1 PDF export, pinch-to-zoom viewer, and native Wi-Fi/Bluetooth printing.",
      ta: "Kotlin, Jetpack Compose, CameraX மற்றும் Room Database கொண்டு உருவாக்கப்பட்ட 100% இணையமில்லா Android ஆவண ஸ்கேனர் — தானியங்கி படப்பிடிப்பு, 5-வகை பட மேம்பாடு, இரட்டை PDF இயந்திரம் மற்றும் Wi-Fi/Bluetooth அச்சிடும் வசதியுடன்.",
    },
    category: "Android Applications",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "CameraX",
      "Room Database",
      "ISO 32000-1 PDF",
      "PrintManager",
    ],
    platformBadges: ["Android Native v2.0.0", "100% Offline", "Room + CameraX"],
    proofHighlight: {
      en: "100% offline · Dual ISO 32000-1 PDF engine · Wi-Fi/BT PrintManager",
      ta: "100% இணையமில்லா · இரட்டை ISO PDF இயந்திரம் · Wi-Fi/BT அச்சு",
    },
    screenshot: "/projects/real-z-scan.jpg",
    githubUrl: "https://github.com/Thaparithan/z-scan-pdf-maker",
    repoName: "z-scan-pdf-maker",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Z Scan: PDF Maker (v2.0.0) is a privacy-first Android document studio under ZYNOR CREATION. Engineered for zero network dependency, it guides users from high-resolution CameraX capture through contrast-aware image enhancement, precision cropping, multi-page PDF compilation, and direct wireless printing.",
        ta: "Z Scan: PDF Maker (v2.0.0) என்பது இணைய இணைப்பே இல்லாமல் ஆவணங்களை ஸ்கேன் செய்து, தெளிவுபடுத்தி, பல-பக்க PDF ஆக மாற்றி நேரடியாக அச்சிட உதவும் பாதுகாப்பான Android செயலியாகும்.",
      },
      problem: {
        en: "Students and everyday mobile users are often forced to use ad-heavy, watermarked, or cloud-dependent scanning apps simply to scan notes and assemble clean multi-page PDF files.",
        ta: "மாணவர்களும் பயனர்களும் குறிப்புகளை PDF ஆக மாற்ற விளம்பரங்கள், வாட்டர்மார்க் மற்றும் இணையத்தைச் சார்ந்த செயலிகளைப் பயன்படுத்த வேண்டிய நிலை உள்ளது.",
      },
      objectives: [
        {
          en: "Deliver reliable CameraX document scanning with real-time stability detection, contrast scoring, and auto-capture.",
          ta: "நிலைத்தன்மை மற்றும் தெளிவு உணரியுடன் கூடிய CameraX தானியங்கி ஆவணப் படப்பிடிப்பை வழங்குதல்.",
        },
        {
          en: "Provide studio-grade image enhancement, precision cropping, and flexible PDF layout presets completely offline.",
          ta: "இணையமின்றி 5-வகை பட மேம்பாடு, துல்லிய வெட்டுதல் மற்றும் A4/Letter PDF அமைப்புகளை உருவாக்குதல்.",
        },
        {
          en: "Integrate an in-app pinch-to-zoom PDF viewer, Room persistence, Storage Access Framework export, and wireless printing.",
          ta: "Room தரவுத்தளம், உள்ளமைக்கப்பட்ட PDF பார்வையாளர் மற்றும் Wi-Fi/Bluetooth அச்சு வசதியை இணைத்தல்.",
        },
      ],
      features: [
        {
          en: "Smart CameraX Scanner: real-time stability detection, contrast scoring, auto-capture trigger, and flash toggle.",
          ta: "நுண்ணறிவு CameraX ஸ்கேனர்: நிலைத்தன்மை உணரி, தெளிவு மதிப்பீடு மற்றும் தானியங்கி படப்பிடிப்பு.",
        },
        {
          en: "5-Mode Image Enhancement Pipeline: Original, Auto-Enhance (white lifting & sharpness), Grayscale, High-Contrast B&W, plus 90° rotation and interactive cropping.",
          ta: "5-வகை பட மேம்பாடு: இயல்பு, தானியங்கி தெளிவு, சாம்பல் நிறம், கருப்பு-வெள்ளை மற்றும் துல்லிய வெட்டு வசதி.",
        },
        {
          en: "Dual PDF Creation Engine: Android PdfDocument with ISO 32000-1 binary PDF 1.4 fallback, A4/US Letter/Fit-Image sizing, orientation, and 3 compression tiers.",
          ta: "இரட்டை PDF உருவாக்க இயந்திரம் (Android PdfDocument + ISO 32000-1 fallback), A4/Letter அளவுகள் மற்றும் 3 சுருக்க நிலைகள்.",
        },
        {
          en: "Built-in Viewer & Direct Printing: 1x–3x pinch-to-zoom viewer, Android PrintManager (Wi-Fi/Bluetooth), and Storage Access Framework export.",
          ta: "1x–3x பெரிதாக்கும் PDF பார்வையாளர், Android PrintManager அச்சு மற்றும் SAF கோப்பு ஏற்றுமதி.",
        },
      ],
      techStack: [
        { layer: "Language & UI", items: ["Kotlin", "Jetpack Compose", "Material 3"] },
        { layer: "Camera & Persistence", items: ["CameraX", "Room Database", "Storage Access Framework"] },
        { layer: "PDF & Printing", items: ["Android PdfDocument", "ISO 32000-1 Binary Fallback", "Android PrintManager"] },
      ],
      developmentProcess: [
        {
          phase: { en: "CameraX Auto-Capture Engine", ta: "CameraX தானியங்கி படப்பிடிப்பு" },
          summary: {
            en: "Built lifecycle-aware CameraX frame analysis measuring frame stability and document contrast before triggering capture.",
            ta: "பட நிலைத்தன்மை மற்றும் தெளிவை அளவிடும் CameraX பகுப்பாய்வு இயந்திரம் உருவாக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Image Processing & Dual PDF Studio", ta: "பட மேம்பாடு & இரட்டை PDF இயந்திரம்" },
          summary: {
            en: "Engineered offline bitmap filters, page reordering, compression profiles, and an ISO 32000-1 PDF 1.4 fallback for cross-device reliability.",
            ta: "இணையமில்லா பட வடிப்பான்கள், பக்க வரிசைப்படுத்தல் மற்றும் ISO 32000-1 PDF fallback கட்டமைக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Room Storage, Viewer & Printing", ta: "Room சேமிப்பு, பார்வையாளர் & அச்சு" },
          summary: {
            en: "Persisted document libraries locally in Room DB with an interactive zoomable viewer and direct PrintManager output.",
            ta: "Room தரவுத்தளச் சேமிப்பு, பெரிதாக்கும் பார்வையாளர் மற்றும் நேரடி அச்சிடும் வசதி இணைக்கப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Processing multi-page high-resolution bitmaps cleanly on mid-range Android devices without OutOfMemory crashes or vendor PdfDocument quirks.",
          ta: "நடுத்தர Android சாதனங்களில் அதிகத் தெளிவு கொண்ட பல பக்கங்களை நினைவகப் பிழையின்றி PDF ஆக மாற்றுதல்.",
        },
      ],
      solutions: [
        {
          en: "Implemented controlled bitmap downsampling, compression tiers (High/Balanced/Compact), and a pure binary ISO 32000-1 PDF 1.4 fallback generator.",
          ta: "கட்டுப்படுத்தப்பட்ட பட அளவுச் சுருக்கம் மற்றும் ISO 32000-1 PDF 1.4 fallback இயந்திரத்தை உருவாக்கி நம்பகத்தன்மையை உறுதிசெய்தேன்.",
        },
      ],
    },
  },
  {
    slug: "scholar-desk",
    title: "Scholar Desk",
    tagline: {
      en: "ZYNOR Creation × TradeX — Structured Academic Support & Digital Services Platform",
      ta: "ZYNOR Creation × TradeX — கட்டமைக்கப்பட்ட கல்வி ஆதரவு & டிஜிட்டல் சேவைகள் தளம்",
    },
    description: {
      en: "A collaborative online platform co-founded and managed together with a friend (ZYNOR Creation × TradeX) to organize university academic guidance, system-development mentoring, documentation support, and research planning across Diploma, HND, and Degree/Top-Up levels.",
      ta: "நண்பருடன் இணைந்து உருவாக்கி நிர்வகிக்கும் (ZYNOR Creation × TradeX) கூட்டு முயற்சி தளம் — Diploma, HND மற்றும் Degree/Top-Up மாணவர்களுக்கான கல்வி வழிகாட்டல், அமைப்பு ஆலோசனை மற்றும் ஆவண ஆதரவை முறையான 5-படி செயல்முறையில் வழங்குகிறது.",
    },
    category: "Web Applications",
    technologies: ["Web Platform", "Responsive UI", "5-Step Request Flow", "Vercel"],
    platformBadges: ["ZYNOR × TradeX", "Live on Vercel", "Ethical Support Policy"],
    proofHighlight: {
      en: "Live on Vercel · 5-step intake workflow · Co-managed initiative",
      ta: "Vercel நேரடித் தளம் · 5-படி கோரிக்கை அமைப்பு · கூட்டு முயற்சி",
    },
    screenshot: "/projects/real-scholar-desk.jpg",
    liveUrl: "https://scholar-desk-alpha.vercel.app",
    featured: true,
    isCollaborative: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Scholar Desk (A ZYNOR Creation × TradeX collaborative initiative co-managed with a friend) transforms informal student assistance into a structured, transparent web platform — covering IT, Software Engineering, Networking, Data Science, Business Management, Engineering, and multidisciplinary research mentoring.",
        ta: "Scholar Desk (ZYNOR Creation × TradeX கூட்டு முயற்சி) பல்கலைக்கழக மாணவர்களுக்கான கல்வி வழிகாட்டல், ஆவணத் தயாரிப்பு மற்றும் தொழில்நுட்ப ஆலோசனைகளை ஒழுங்கமைக்கப்பட்ட இணையத் தளமாக வழங்குகிறது.",
      },
      problem: {
        en: "Coordinating diverse university support requests through scattered chats led to unclear scope, inconsistent turnaround expectations, and difficulty communicating ethical learning-support boundaries.",
        ta: "சிதறிய செய்திகளின் மூலம் மாணவர் கோரிக்கைகளைக் கையாளுவது சேவை எல்லை மற்றும் நெறிமுறைத் தெளிவைக் குறைத்தது.",
      },
      objectives: [
        {
          en: "Organize student requests into a clear 5-step intake flow: University → Qualification → Study Field → Category → Support Type.",
          ta: "பல்கலைக்கழகம் → தகுதி → துறை → வகை → ஆதரவு என 5-படி தெளிவான கோரிக்கை முறையை அமைத்தல்.",
        },
        {
          en: "Maintain strict ethical academic-support standards focused on mentoring, documentation guidance, proofreading, and feedback rounds.",
          ta: "கல்வி நெறிமுறைகளைப் பேணி வழிகாட்டல், ஆவண வடிவமைப்பு, திருத்தம் மற்றும் பின்னூட்ட ஆதரவை மட்டுமே வழங்குதல்.",
        },
      ],
      features: [
        {
          en: "5-Step Structured Intake covering Diploma, HND, and Degree / Top-Up tracks across 10+ academic disciplines.",
          ta: "10-க்கும் மேற்பட்ட கல்வித் துறைகளில் Diploma, HND மற்றும் Degree/Top-Up மாணவர்களுக்கான 5-படி வழிமுறை.",
        },
        {
          en: "Transparent scope tiers (Essential, Standard, Comprehensive) with included feedback & revision cycles.",
          ta: "தெளிவான சேவை நிலைகள் (Essential, Standard, Comprehensive) மற்றும் பின்னூட்ட திருத்தச் சுழற்சிகள்.",
        },
        {
          en: "Explicit Academic Integrity Policy clarifying that ScholarDesk provides learning support and guidance rather than submitting graded work for students.",
          ta: "மாணவர்களின் சொந்தக் கற்றலுக்கும் முன்னேற்றத்திற்கும் மட்டுமே உதவும் வெளிப்படையான கல்வி நெறிமுறைக் கொள்கை.",
        },
      ],
      techStack: [
        { layer: "Platform & Delivery", items: ["Responsive Web App", "Service Workflow Architecture", "Vercel Hosting"] },
        { layer: "Brand & Documentation", items: ["Service Catalog Design", "Ethical Policy Framework"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Co-Founder Workflow Architecture", ta: "கூட்டுப் பணிப்பாய்வு வடிவமைப்பு" },
          summary: {
            en: "Mapped university disciplines, qualification levels, and revision policies together with my co-founder under ZYNOR Creation × TradeX.",
            ta: "நண்பருடன் இணைந்து பல்கலைக்கழகத் துறைகள், சேவை எல்லைகள் மற்றும் திருத்தக் கொள்கைகளை வடிவமைத்தோம்.",
          },
        },
        {
          phase: { en: "Web Storefront & Catalog Launch", ta: "வலைத் தளம் & பட்டியல் வெளியீடு" },
          summary: {
            en: "Launched the live web platform on Vercel alongside a clean visual service catalog.",
            ta: "Vercel-இல் நேரடி வலைத் தளத்தையும் காட்சி சேவைப் பட்டியலையும் வெளியிட்டோம்.",
          },
        },
      ],
      challenges: [
        {
          en: "Designing clear, transparent academic-support packages across multiple qualification levels while upholding strict university academic-integrity policies.",
          ta: "பல்வேறு கல்வி நிலைகளுக்கும் தெளிவான சேவை அமைப்பை உருவாக்கும் அதே வேளையில் கடுமையான கல்வி நெறிமுறைகளைப் பேணுவது.",
        },
      ],
      solutions: [
        {
          en: "Structured scope-based guidance tiers (never grade guarantees) paired with explicit student-authorship and ethics notices.",
          ta: "மதிப்பெண் உத்தரவாதம் இன்றி சேவை எல்லை அடிப்படையிலான வழிகாட்டல் நிலைகளையும் வெளிப்படையான நெறிமுறை அறிவிப்புகளையும் இணைத்தோம்.",
        },
      ],
    },
  },

  // =========================================================================
  // UPGRADED FLAGSHIP ZYNOR CREATION SOFTWARE PRODUCTS
  // =========================================================================
  {
    slug: "z-editz",
    title: "Z-editz",
    tagline: {
      en: "Cross-Platform Offline-First AI Non-Linear Video Editor (Web · Android APK · Windows Electron)",
      ta: "பல-தள இணையமில்லா AI காணொளித் தொகுப்பி (Web · Android APK · Windows Electron)",
    },
    description: {
      en: "A cross-platform offline-first non-linear video editor packaged for Web, Android (Capacitor APK), and Windows Desktop (Electron) — combining a multi-track timeline (80-depth undo/redo), DaVinci-style 3-way color wheels & 256-LUT RGB curves, real-time scopes, Web Audio 3-band EQ, Gemini Auto-Subtitles (SRT) & AI Colorist, and IndexedDB persistence.",
      ta: "Web, Android (Capacitor APK) மற்றும் Windows (Electron) ஆகிய தளங்களுக்கான இணையமில்லா AI காணொளித் தொகுப்பி — பல-தட காலவரிசை, DaVinci பாணி நிறத் திருத்தம் & RGB scopes, Web Audio 3-band EQ, Gemini தானியங்கி வசனங்கள் (SRT) மற்றும் IndexedDB சேமிப்பகத்துடன்.",
    },
    category: "AI & Software Tools",
    technologies: [
      "TypeScript",
      "React",
      "Gemini AI",
      "Electron",
      "Capacitor Android",
      "Web Audio API",
      "IndexedDB",
    ],
    platformBadges: ["Web App", "Android APK", "Windows Electron"],
    proofHighlight: {
      en: "Web + Android APK + Windows .exe · 80-step undo · 4 live scopes",
      ta: "Web + Android APK + Windows .exe · 80-நிலை undo · 4 நிற அளவிகள்",
    },
    screenshot: "/projects/real-z-editz.jpg",
    githubUrl: "https://github.com/Thaparithan/Z-editz",
    repoName: "Z-editz",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Z-editz is a flagship creative engineering suite built under ZYNOR CREATION and distributed across Web, Android (`Z-editz.apk` via Capacitor), and standalone Windows Desktop (`Z-editz.exe` via Electron). It delivers desktop-caliber color grading, compositing, audio mixing, and Gemini AI tooling while keeping every media project 100% offline-persistent via IndexedDB.",
        ta: "Z-editz என்பது Web, Android (`Z-editz.apk`) மற்றும் Windows (`Z-editz.exe`) தளங்களில் இயங்கும் ZYNOR CREATION-இன் முதன்மை காணொளித் தொகுப்பு மென்பொருளாகும். DaVinci பாணி நிறத் திருத்தம், ஒலி கலவை மற்றும் Gemini AI வசதிகளை முழுமையான இணையமில்லா சேமிப்புடன் வழங்குகிறது.",
      },
      problem: {
        en: "Modern AI video editors often lock creators behind cloud uploads, subscription paywalls, or single-platform binaries that struggle offline.",
        ta: "நவீன AI காணொளித் தொகுப்பிகள் அதிக சந்தா கட்டணம் மற்றும் இணையப் பதிவேற்றங்களைச் சார்ந்திருப்பதால் இணையமில்லா நேரடித் தொகுப்பு கடினமாகிறது.",
      },
      objectives: [
        {
          en: "Build a deterministic multi-track non-linear editor (V1, V2, Title, Audio, Overlay) with ripple/slip editing, snapping, keyframes, and 80-step undo/redo.",
          ta: "V1, V2, Title, Audio, Overlay தடங்கள், keyframe மற்றும் 80-நிலை undo/redo கொண்ட காலவரிசையை உருவாக்குதல்.",
        },
        {
          en: "Implement DaVinci Resolve-style color grading (Lift/Gamma/Gain wheels, 256-LUT RGB curves, chroma keying) and live video scopes.",
          ta: "3-வழி நிற சக்கரங்கள், 256-LUT RGB வளைவுகள் மற்றும் நேரடி RGB Parade/Waveform/Vectorscope காட்சிகளை உருவாக்குதல்.",
        },
        {
          en: "Integrate Gemini AI for timestamped SRT auto-subtitles and natural-language color grading while packaging installable Android & Windows releases.",
          ta: "Gemini AI தானியங்கி SRT வசனங்கள் மற்றும் இயல்புமொழி நிறத் திருத்தத்தை இணைத்து Android & Windows நிறுவிகளை வெளியிடுதல்.",
        },
      ],
      features: [
        {
          en: "Multi-Track Timeline: V1, V2, Title, Audio, and Overlay tracks with ripple/slip edits, speed ramping, keyframing, and 80-depth undo/redo.",
          ta: "பல-தட காலவரிசை: V1, V2, Title, Audio, Overlay தடங்கள், வேகக் கட்டுப்பாடு மற்றும் 80-நிலை undo/redo.",
        },
        {
          en: "DaVinci-Style Color Suite & Scopes: Lift/Gamma/Gain wheels, 256-LUT RGB curves, chroma key, RGB Parade, Waveform, 256-bin Histogram, and Vectorscope.",
          ta: "DaVinci பாணி நிறத் திருத்தம்: Lift/Gamma/Gain, 256-LUT RGB வளைவுகள், chroma keying மற்றும் 4 நேரடி நிற அளவிகள்.",
        },
        {
          en: "Gemini AI Studio: Gemini Auto-Subtitles (voiceover → timestamped SRT) and Gemini AI Colorist (prompt-driven cinematic color looks).",
          ta: "Gemini AI கருவிகள்: குரலிலிருந்து தானியங்கி SRT வசனங்கள் மற்றும் prompt அடிப்படையிலான AI நிற வடிவமைப்பு.",
        },
        {
          en: "Web Audio Mixer & Synchronized Export: 3-band parametric EQ, dynamics compressor, stereo panning, VU meters, offscreen canvas + Web Audio stream export, and IndexedDB persistence.",
          ta: "Web Audio 3-band EQ, compressor, VU அளவி, ஒத்திசைக்கப்பட்ட காணொளி ஏற்றுமதி மற்றும் IndexedDB சேமிப்பகம்.",
        },
      ],
      techStack: [
        { layer: "Core App", items: ["TypeScript", "React", "Vite", "IndexedDB"] },
        { layer: "Media & AI", items: ["2D Canvas Compositor", "Web Audio API", "256-LUT Grading", "Gemini AI"] },
        { layer: "Distribution", items: ["Electron (Windows .exe)", "Capacitor (Android .apk)", "Web SPA"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Compositor & Timeline Core", ta: "காலவரிசை & காட்சித் தொகுப்பு இயந்திரம்" },
          summary: {
            en: "Engineered a 2D Canvas painter's-algorithm compositor with procedural film grain, light leaks, bokeh, transitions, and 80-step undo state history.",
            ta: "2D Canvas தொகுப்பு இயந்திரம், காட்சி விளைவுகள் மற்றும் 80-நிலை வரலாற்று அமைப்பு உருவாக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Color Scopes, Web Audio & Gemini AI", ta: "நிற அளவிகள், ஒலி & Gemini AI" },
          summary: {
            en: "Added real-time RGB/Histogram/Vectorscope analysis, 3-band parametric EQ, and decoupled Gemini AI subtitle & colorist pipelines.",
            ta: "நேரடி நிற அளவிகள், 3-band EQ மற்றும் இணையமில்லா தொகுப்பைப் பாதிக்காத Gemini AI கருவிகள் இணைக்கப்பட்டன.",
          },
        },
        {
          phase: { en: "Cross-Platform Packaging", ta: "பல-தள மென்பொருள் வெளியீடு" },
          summary: {
            en: "Packaged standalone Windows Desktop (Electron) and Android (Capacitor APK) installers with IndexedDB offline project storage.",
            ta: "Windows Electron (.exe) மற்றும் Android Capacitor (.apk) நிறுவிகள் உருவாக்கப்பட்டன.",
          },
        },
      ],
      challenges: [
        {
          en: "Keeping frame-accurate multi-track compositing, color scopes, and Web Audio mixing synchronized cleanly during live scrubbing and export.",
          ta: "பல-தட காட்சித் தொகுப்பு, நிற அளவிகள் மற்றும் ஒலி கலவையை நேரடி இயக்கத்திலும் ஏற்றுமதியிலும் துல்லியமாக ஒத்திசைத்தல்.",
        },
      ],
      solutions: [
        {
          en: "Combined offscreen canvas compositing with Web Audio MediaStream destination capture and persistent IndexedDB blob caching.",
          ta: "Offscreen canvas தொகுப்பு, Web Audio MediaStream பதிவு மற்றும் IndexedDB தரவுச் சேமிப்பை ஒருங்கிணைத்தேன்.",
        },
      ],
    },
  },
  {
    slug: "zynor-humanize",
    title: "ZYNOR-humanize",
    tagline: {
      en: "Commercial-Grade BYOK Multi-Provider AI Writing SaaS (33 Routes · Docker · Firebase · AES-256-GCM)",
      ta: "வணிகத் தர BYOK பல-AI எழுத்து மேம்பாட்டு SaaS தளம் (33 Routes · Docker · Firebase · AES-256-GCM)",
    },
    description: {
      en: "A full-stack Bring-Your-Own-API-Key (BYOK) AI writing improvement SaaS built with React 19, Node.js 24/Express, Docker, and Firebase Firestore — featuring a Smart AI Failover Router across OpenRouter, Google Gemini, and Anthropic Claude, AES-256-GCM server-side key encryption, TOTP 2FA, multilingual EN/TA/SI studio, and automated backend/frontend test suites.",
      ta: "React 19, Node.js 24/Express, Docker மற்றும் Firebase Firestore கொண்டு உருவாக்கப்பட்ட முழு-அடுக்கு BYOK AI SaaS தளம் — OpenRouter, Gemini & Claude Smart Failover Router, AES-256-GCM பாதுகாப்பு, TOTP 2FA மற்றும் தமிழ்/ஆங்கிலம்/சிங்களம் எழுத்து இடைமுகத்துடன்.",
    },
    category: "Web Applications",
    technologies: [
      "React 19",
      "Node.js / Express",
      "Firebase / Firestore",
      "Docker",
      "AES-256-GCM & 2FA",
      "Multi-Provider AI",
    ],
    platformBadges: ["33 SaaS Routes", "Docker + Cloud Run", "AES-256-GCM + 2FA"],
    proofHighlight: {
      en: "33 routes · AES-256-GCM key vault · 3-provider AI failover router",
      ta: "33 வழிகள் · AES-256-GCM பாதுகாப்பு · 3-AI தானியங்கி failover",
    },
    screenshot: "/projects/real-zynor-humanize.jpg",
    githubUrl: "https://github.com/Thaparithan/ZYNOR-humanize",
    repoName: "ZYNOR-humanize",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "ZYNOR HUMANIZE v1.0.0 is an end-to-end commercial-grade BYOK AI SaaS architecture built under ZYNOR CREATION. Rather than sharing one central key or claiming detector bypass, it empowers users to bring their own OpenRouter, Google Gemini, and Anthropic Claude keys safely under AES-256-GCM encryption and intelligent automatic failover routing across 33 complete SaaS routes.",
        ta: "ZYNOR HUMANIZE v1.0.0 என்பது பயனர்கள் தங்கள் சொந்த OpenRouter, Gemini மற்றும் Claude API விசைகளை AES-256-GCM பாதுகாப்பு மற்றும் Smart AI Failover Routing மூலம் பயன்படுத்தும் 33-route முழுமையான SaaS மென்பொருள் கட்டமைப்பாகும்.",
      },
      problem: {
        en: "Users wanting natural, clearer prose across multiple languages often face locked subscriptions, single-provider rate-limit failures (429/5xx), and opaque security around stored API keys.",
        ta: "பல மொழிகளில் எழுத்தை மேம்படுத்த விரும்பும் பயனர்கள் அதிக கட்டணங்கள், AI API வரம்புப் பிழைகள் (429/5xx) மற்றும் API விசைப் பாதுகாப்புச் சிக்கல்களை எதிர்கொள்கிறார்கள்.",
      },
      objectives: [
        {
          en: "Engineer a Smart AI Routing Engine with drag-and-drop priority, cooldowns, exponential backoff, Idempotency-Key deduplication, and Free-Only protection by default.",
          ta: "தானியங்கி failover, exponential backoff, Idempotency-Key பாதுகாப்பு மற்றும் இலவச-முறை இயல்புநிலை கொண்ட Smart AI Router உருவாக்குதல்.",
        },
        {
          en: "Implement enterprise-grade security: AES-256-GCM key vault, optional ephemeral session-only keys, Firebase Auth, TOTP 2FA, zero-trust Firestore rules, and Pino log redaction.",
          ta: "AES-256-GCM விசைப் பாதுகாப்பு, Firebase Auth, TOTP 2FA, Zero-Trust Firestore விதிகள் மற்றும் Pino log மறைப்பு அமைத்தல்.",
        },
        {
          en: "Deliver a 33-route SaaS platform complete with technical architecture, database schema, security, deployment, and automated testing documentation.",
          ta: "33-route SaaS இடைமுகம், முழு தொழில்நுட்ப ஆவணங்கள் மற்றும் தானியங்கி சோதனைத் தொகுப்புகளை வழங்குதல்.",
        },
      ],
      features: [
        {
          en: "BYOK Multi-Provider Engine: Connect multiple OpenRouter, Google Gemini, and Anthropic Claude keys with live model discovery and token/cost telemetry.",
          ta: "BYOK பல-வழங்குநர் அமைப்பு: OpenRouter, Google Gemini & Anthropic Claude விசை மேலாண்மை மற்றும் நேரடி பயன்பாட்டுக் கண்காணிப்பு.",
        },
        {
          en: "Smart Failover Router: Automatic recovery across rate limits (429), quota exhaustion, provider outages (5xx), and invalid keys with Free-Only default safety.",
          ta: "Smart Failover Router: 429/5xx பிழைகளில் தானியங்கி மாற்று வழித்தடம் மற்றும் இலவச-முறை பாதுகாப்பு.",
        },
        {
          en: "Humanizer Studio: Two-column workspace with 7 writing styles, 3 length targets, meaning preservation, and multilingual support (English, Tamil, Sinhala).",
          ta: "எழுத்து மேம்பாட்டு இடைமுகம்: 7 எழுத்துப் பாணிகள், 3 நீள இலக்குகள் மற்றும் தமிழ்/ஆங்கிலம்/சிங்களம் ஆதரவு.",
        },
        {
          en: "Enterprise Security & Complete SaaS Suite: AES-256-GCM vault, TOTP 2FA + backup recovery codes, 13+ Firestore collections, 12-step API Learning Centre, and Owner Admin Console.",
          ta: "AES-256-GCM பாதுகாப்பு, TOTP 2FA, 13+ Firestore தொகுப்புகள், 12-படி API கற்றல் மையம் மற்றும் நிர்வாகக் கட்டுப்பாட்டகம்.",
        },
      ],
      techStack: [
        { layer: "Frontend SPA", items: ["React 19", "Vite 6", "Tailwind CSS", "33 SaaS Routes"] },
        { layer: "Backend & AI", items: ["Node.js 24", "Express REST API", "OpenRouter", "Gemini", "Claude", "Pino"] },
        { layer: "Cloud & Security", items: ["Docker", "Firebase Auth", "Cloud Firestore (Zero-Trust)", "AES-256-GCM", "TOTP 2FA"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Security & Schema Architecture", ta: "பாதுகாப்பு & தரவுத்தள கட்டமைப்பு" },
          summary: {
            en: "Designed 13+ Cloud Firestore collections, zero-trust security rules, AES-256-GCM versioned key vaulting, and RBAC + TOTP 2FA flows.",
            ta: "13+ Firestore தொகுப்புகள், Zero-Trust விதிகள், AES-256-GCM குறியாக்கம் மற்றும் 2FA பாதுகாப்பு உருவாக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Smart Routing & Adapter Layer", ta: "Smart Routing & வழங்குநர் அடுக்கு" },
          summary: {
            en: "Built unified adapters for OpenRouter, Gemini, and Claude with error classification, cooldown timers, and idempotent request handling.",
            ta: "OpenRouter, Gemini மற்றும் Claude-க்கான ஒருங்கிணைந்த failover மற்றும் cooldown கட்டமைப்பு அமைக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Dockerization, Testing & Documentation", ta: "Docker, சோதனை & ஆவணப்படுத்தல்" },
          summary: {
            en: "Containerized backend for Cloud Run, wrote backend/frontend automated tests, and produced a 9-document engineering spec suite.",
            ta: "Docker கொள்கலன், தானியங்கி சோதனைகள் மற்றும் 9-ஆவண தொழில்நுட்ப வழிகாட்டி தொகுக்கப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Preventing secret leakage, duplicate billing, or accidental paid-model charges during multi-provider automatic failover.",
          ta: "பல-AI failover செயல்பாட்டின் போது API விசைக் கசிவு அல்லது எதிர்பாராத கட்டணப் பயன்பாட்டைத் தடுப்பது.",
        },
      ],
      solutions: [
        {
          en: "Enforced server-side AES-256-GCM encryption + Pino log redaction, Idempotency-Key headers, and strict Free-Only defaults requiring explicit consent for paid fallbacks.",
          ta: "AES-256-GCM குறியாக்கம், Pino log மறைப்பு, Idempotency-Key மற்றும் கடுமையான இலவச-முறை இயல்புநிலையைச் செயல்படுத்தினேன்.",
        },
      ],
    },
  },
  {
    slug: "z-cliping",
    title: "Z-CLIPING (Zynor Clip Studio)",
    tagline: {
      en: "Full-Stack Local AI Gaming Stream Clipper & 9:16 Auto-Editor (FastAPI · Next.js · FFmpeg · Whisper)",
      ta: "முழு-அடுக்கு உள்ளூர் AI கேமிங் காணொளி க்ளிப்பர் & 9:16 தானியங்கி தொகுப்பி (FastAPI · Next.js · FFmpeg)",
    },
    description: {
      en: "A local full-stack AI video clipping studio powered by a Python FastAPI backend and Next.js TypeScript frontend — combining yt-dlp + NumPy audio hype-spike detection, local CPU Faster-Whisper word-by-word animated .ass subtitles, OpenRouter/Gemini viral hook ranking, and FFmpeg 16:9→9:16 split-screen vertical rendering.",
      ta: "Python FastAPI மற்றும் Next.js TypeScript கொண்டு உருவாக்கப்பட்ட உள்ளூர் AI காணொளி க்ளிப்பர் — yt-dlp + NumPy ஒலி உச்சக் கண்டறிதல், உள்ளூர் Faster-Whisper அசைவு வசனங்கள், AI தலைப்புத் தேர்வு மற்றும் FFmpeg 16:9→9:16 செங்குத்துக் காணொளி உருவாக்கத்துடன்.",
    },
    category: "AI & Software Tools",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "FFmpeg",
      "Faster-Whisper",
      "NumPy",
    ],
    platformBadges: ["FastAPI + Next.js", "FFmpeg + Whisper", "100% Local Pipeline"],
    proofHighlight: {
      en: "100% local Whisper captions · Audio-only VOD spike probe · 9:16 FFmpeg",
      ta: "உள்ளூர் Whisper வசனங்கள் · NumPy ஒலி ஆய்வு · 9:16 FFmpeg",
    },
    screenshot: "/projects/real-z-cliping.jpg",
    githubUrl: "https://github.com/Thaparithan/Z-CLIPING",
    repoName: "Z-CLIPING",
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Zynor Clip Studio (Z-CLIPING) transforms long 16:9 gaming VODs and OBS/ShadowPlay recordings into ready-to-post 1080×1920 9:16 vertical shorts for YouTube Shorts, Instagram Reels, and TikTok — running audio analysis, transcription, and FFmpeg compositing locally without cloud render fees.",
        ta: "Zynor Clip Studio நீண்ட 16:9 கேமிங் காணொளிகளை YouTube Shorts, Reels மற்றும் TikTok-க்கான 1080×1920 9:16 செங்குத்துக் காணொளிகளாக உள்ளூரிலேயே தானாகத் தொகுக்கும் முழு-அடுக்கு AI செயலியாகும்.",
      },
      problem: {
        en: "Scanning multi-hour gaming streams manually for viral highlights, cropping separate facecam and gameplay zones, and animating word-by-word captions takes hours per clip.",
        ta: "பல மணி நேர கேமிங் காணொளிகளில் சுவாரசியமான தருணங்களைத் தேடி, facecam + gameplay பிரித்து, வார்த்தை வார்த்தையாக வசனங்கள் சேர்ப்பதற்கு அதிக நேரம் பிடிக்கும்.",
      },
      objectives: [
        {
          en: "Detect top viral/hype windows from long YouTube VODs in low memory via yt-dlp audio-only streaming and NumPy energy-spike analysis.",
          ta: "yt-dlp மற்றும் NumPy ஒலி ஆற்றல் பகுப்பாய்வு மூலம் நீண்ட காணொளிகளிலிருந்து சிறந்த தருணங்களைக் குறைந்த நினைவகத்தில் கண்டறிதல்.",
        },
        {
          en: "Generate 100% local word-by-word animated .ass subtitles via Faster-Whisper (CPU int8) and rank hooks with free-tier OpenRouter/Gemini AI.",
          ta: "Faster-Whisper மூலம் உள்ளூர் அசைவு வசனங்களை (.ass) உருவாக்கி AI மூலம் கவர்ச்சியான தலைப்புகளை வரிசைப்படுத்துதல்.",
        },
        {
          en: "Render crisp 1080×1920 split-screen vertical videos via FFmpeg with interactive draggable Facecam crop selection.",
          ta: "இழுத்து அமைக்கும் Facecam வெட்டுத் தேர்வுடன் FFmpeg மூலம் 1080×1920 செங்குத்துக் காணொளியை உருவாக்குதல்.",
        },
      ],
      features: [
        {
          en: "16:9 → 9:16 Split-Screen Auto-Editor (FFmpeg): Interactive draggable & resizable Facecam crop on top (configurable split ratio) + center-cropped gameplay stacked vertically.",
          ta: "FFmpeg 16:9 → 9:16 பிரிப்புத் தொகுப்பி: மேலே Facecam + கீழே gameplay என துல்லியமாக இணைக்கும் வசதி.",
        },
        {
          en: "Local Word-by-Word Captions: Faster-Whisper CPU int8 transcription generating .srt + libass animated .ass active-word highlight styles (Yellow Pop, Neon Cyan, Clean White).",
          ta: "Faster-Whisper உள்ளூர் ஒலி-எழுத்து மாற்றம் + libass அசைவு வார்த்தை வசனப் பாணிகள்.",
        },
        {
          en: "Viral Moment Detector: Low-memory yt-dlp audio stream + NumPy hype-spike detection (±20s buffer) + AI Top-5 hook ranking + targeted HD segment downloads.",
          ta: "yt-dlp + NumPy ஒலி உச்சக் கண்டறிதல், AI Top-5 தருணத் தேர்வு மற்றும் குறிப்பிட்ட HD பகுதி பதிவிறக்கம்.",
        },
        {
          en: "Bold Hook Banner Overlays: AI-suggested or editable hook cards placed cleanly at the split seam or top frame.",
          ta: "AI பரிந்துரைக்கும் அல்லது திருத்தக்கூடிய கவர்ச்சியான தலைப்புப் பதாகை (Hook Banner) அடுக்குகள்.",
        },
      ],
      techStack: [
        { layer: "Backend & AI", items: ["Python", "FastAPI", "Uvicorn", "Faster-Whisper", "NumPy", "OpenRouter / Gemini"] },
        { layer: "Media Engine", items: ["FFmpeg (vstack + libass)", "yt-dlp (--download-sections)"] },
        { layer: "Frontend", items: ["Next.js", "TypeScript", "Interactive Crop Canvas"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Low-Memory Audio Spike Detection", ta: "குறைந்த நினைவக ஒலிப் பகுப்பாய்வு" },
          summary: {
            en: "Built stream-decoded NumPy energy profiling over yt-dlp audio tracks so even 10-hour VODs analyze smoothly without downloading full 4K video.",
            ta: "முழு 4K காணொளியைப் பதிவிறக்காமல் ஒலித் தடத்தை மட்டும் பகுப்பாய்வு செய்து சிறந்த தருணங்களைக் கண்டறியும் அமைப்பு உருவாக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Whisper Captions & FFmpeg Compositor", ta: "Whisper வசனங்கள் & FFmpeg தொகுப்பு" },
          summary: {
            en: "Wired Faster-Whisper word timestamps into styled .ass subtitle scripts burned cleanly onto split-screen 1080×1920 FFmpeg renders.",
            ta: "Faster-Whisper நேர முத்திரைகளை அசைவு .ass வசனங்களாக மாற்றி FFmpeg 1080×1920 வெளியீட்டில் இணைத்தேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Avoiding massive disk usage on 10-hour streams and keeping caption timing locked to split-screen trims.",
          ta: "10-மணி நேரக் காணொளிகளில் அதிக சேமிப்பு இடத்தைப் பயன்படுத்தாமல் துல்லியமான வசன நேரத்தைப் பராமரித்தல்.",
        },
      ],
      solutions: [
        {
          en: "Used audio-only VOD probing followed by yt-dlp `--download-sections` to fetch only selected HD clip windows directly into the FFmpeg pipeline.",
          ta: "முதலில் ஒலியை மட்டும் ஆய்வு செய்து, தேர்ந்தெடுக்கப்பட்ட HD பகுதியை மட்டும் `--download-sections` மூலம் பதிவிறக்கும் வழிமுறையைப் பயன்படுத்தினேன்.",
        },
      ],
    },
  },
  {
    slug: "zview-android",
    title: "ZView & ZScan Feedback Portal",
    tagline: {
      en: "Android PDF Workflow Paired with Firebase Cloud Functions & Zero-Trust Feedback Portal",
      ta: "Android PDF செயலி + Firebase Cloud Functions & பாதுகாப்பான பின்னூட்ட வலைத் தளம்",
    },
    description: {
      en: "An end-to-end Android document scanning workflow paired with a dark-first React 19 + TypeScript + Firebase companion portal (Cloud Functions, Firestore strict allowlist rules, Zod validation, Vitest automated testing, and an 8-metric Admin Analytics Dashboard).",
      ta: "Android ஆவண ஸ்கேனிங் செயலியுடன் இணைந்த React 19, TypeScript, Zod, Firebase Cloud Functions, Zero-Trust Firestore விதிகள், Vitest சோதனைகள் மற்றும் 8-அளவீட்டு நிர்வாகப் பலகம் கொண்ட பின்னூட்டத் தளம்.",
    },
    category: "Android Applications",
    technologies: [
      "Kotlin",
      "React 19",
      "TypeScript",
      "Firebase Cloud Functions",
      "Firestore Rules",
      "Vitest",
    ],
    platformBadges: ["Android + Web Portal", "Firebase Functions", "Vitest Tested"],
    screenshot: "/projects/real-zview.jpg",
    githubUrl: "https://github.com/Thaparithan/ZView-android",
    repoName: "ZView-android",
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "ZView pairs native Android document scanning and PDF generation with the production-ready ZScan Feedback & Developer Portal — a dark-first React 19 + TypeScript + Firebase web application engineered to integrate directly inside Android `Settings → Personal Review & Feedback`.",
        ta: "ZView என்பது Android ஆவண ஸ்கேனிங் மற்றும் PDF பணிப்பாய்வை, Firebase Cloud Functions மற்றும் கடுமையான Firestore பாதுகாப்பு விதிகள் கொண்ட ZScan பின்னூட்ட & நிர்வாகத் தளத்துடன் இணைக்கும் முழுமையான தீர்வாகும்.",
      },
      problem: {
        en: "Independent mobile apps rarely include a secure, spam-resistant bug reporting, rating, and admin triage portal separated cleanly from the offline mobile binary.",
        ta: "சுயாதீன மொபைல் செயலிகளில் பாதுகாப்பான பிழை அறிவிப்பு, மதிப்பீடு மற்றும் நிர்வாகப் பகுப்பாய்வுத் தளம் இல்லாததால் தொடர் மேம்பாடு கடினமாகிறது.",
      },
      objectives: [
        {
          en: "Deliver fast Android document capture and PDF export alongside a seamless feedback submission flow.",
          ta: "விரைவான Android ஆவண ஸ்கேனிங் மற்றும் எளிய பின்னூட்டச் சமர்ப்பிப்பு முறையை வழங்குதல்.",
        },
        {
          en: "Enforce server-side Zod validation, rate limiting via Firebase Cloud Functions, strict Firestore field-allowlists, and automated Vitest verification.",
          ta: "Zod சரிபார்ப்பு, Firebase Cloud Functions கட்டுப்பாடு, Firestore அனுமதிப் பட்டியல் மற்றும் Vitest தானியங்கி சோதனைகளை அமைத்தல்.",
        },
      ],
      features: [
        {
          en: "Companion Web Portal (React 19 + TypeScript + Tailwind + React Router v7) with original geometric SVG scanner branding.",
          ta: "React 19, TypeScript & Tailwind கொண்டு உருவாக்கப்பட்ட தனித்துவமான இருண்ட வடிவமைப்பு பின்னூட்டத் தளம்.",
        },
        {
          en: "Serverless Security: Firebase Cloud Functions (`submitFeedback`, `setAdminClaim`), custom admin claims, and Firestore rules denying public reads.",
          ta: "Firebase Cloud Functions (`submitFeedback`, `setAdminClaim`) மற்றும் பொது வாசிப்பைத் தடுக்கும் Firestore விதிகள்.",
        },
        {
          en: "Admin Operations Dashboard: 8 real-time calculated metric cards, priority/status triage badges, submission detail inspector, and Vitest + RTL test suite.",
          ta: "8 நேரடி அளவீட்டு அட்டைகள், முன்னுரிமை/நிலை வகைப்படுத்தல் மற்றும் Vitest + RTL தானியங்கி சோதனைகள்.",
        },
      ],
      techStack: [
        { layer: "Mobile", items: ["Kotlin", "Android SDK", "PDF Pipeline"] },
        { layer: "Companion Web", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Zod"] },
        { layer: "Cloud & QA", items: ["Firebase Auth", "Cloud Firestore", "Cloud Functions", "Vitest", "Testing Library"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Android Scan-to-PDF Flow", ta: "Android ஸ்கேன்-PDF பணிப்பாய்வு" },
          summary: {
            en: "Built offline document digitization and multi-page PDF export verified via sample scan exports.",
            ta: "இணையமில்லா ஆவண ஸ்கேனிங் மற்றும் பல-பக்க PDF ஏற்றுமதி உருவாக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Firebase Backend & Admin Console", ta: "Firebase பின்தளம் & நிர்வாகப் பலகம்" },
          summary: {
            en: "Implemented Zod-validated Cloud Functions, zero-public-read Firestore rules, admin custom claims scripts, and Vitest UI tests.",
            ta: "Zod சரிபார்ப்பு, Cloud Functions, கடுமையான Firestore விதிகள் மற்றும் Vitest சோதனைகள் அமைக்கப்பட்டன.",
          },
        },
      ],
      challenges: [
        {
          en: "Allowing unauthenticated app users to submit feedback safely without exposing other users' submissions or opening Firestore to spam.",
          ta: "உள்நுழையாத பயனர்கள் பாதுகாப்பாகக் கருத்துகளை அனுப்ப அனுமதிக்கும் அதே வேளையில் பிறரின் தரவையும் spam தாக்குதல்களையும் தடுப்பது.",
        },
      ],
      solutions: [
        {
          en: "Routed submissions through rate-limited Zod-validated Cloud Functions with strict Firestore field allowlists and custom-claim admin-only read rules.",
          ta: "Zod சரிபார்ப்பு கொண்ட Cloud Functions, கடுமையான Firestore புலம் அனுமதி மற்றும் நிர்வாகி-மட்டும் வாசிப்பு விதிகளைப் பயன்படுத்தினேன்.",
        },
      ],
    },
  },

  // =========================================================================
  // NEW #1 ACADEMIC RESEARCH & DATA ANALYTICS SHOWCASE (CRP + SPSS)
  // =========================================================================
  {
    slug: "website-security-research-spss",
    title: "Website Security Effectiveness — Quantitative SPSS Research",
    tagline: {
      en: "Pearson HND Computing Research Project (N=150, n=129) · IBM SPSS & A3 Academic Poster",
      ta: "இணையதளப் பாதுகாப்புத் திறன் குறித்த அளவுசார் IBM SPSS ஆராய்ச்சி (N=150, n=129)",
    },
    description: {
      en: "An empirical quantitative research study investigating the impact of Vulnerability Assessment (VA), Patch Management (PM), and Web Application Firewalls (WAF) on Website Security Effectiveness among Government IT Supportive Staffs in Batticaloa District, Sri Lanka — analyzed in IBM SPSS (Reliability, Factor, Correlation & Regression) with an A3 Academic Research Poster.",
      ta: "இலங்கையின் மட்டக்களப்பு மாவட்ட அரச கல்வித் துறை IT பணியாளர்களிடையே (N=150, n=129) Vulnerability Assessment, Patch Management மற்றும் WAF ஆகியவை இணையதளப் பாதுகாப்புத் திறனில் ஏற்படுத்தும் தாக்கத்தை IBM SPSS (நம்பகத்தன்மை, தொடர்பு & பின்னடைவு பகுப்பாய்வு) மூலம் ஆய்வு செய்த ஆராய்ச்சித் திட்டம்.",
    },
    category: "Data & Analytics",
    technologies: [
      "IBM SPSS Statistics",
      "Quantitative Research",
      "Regression Analysis",
      "Reliability & Factor",
      "Cybersecurity",
      "Research Onion",
    ],
    platformBadges: ["IBM SPSS", "n = 129 Sample", "A3 Research Poster PDF"],
    proofHighlight: {
      en: "n = 129 stratified sample (150 institutions) · SPSS regression + A3 PDF",
      ta: "n = 129 மாதிரி (150 நிறுவனங்கள்) · IBM SPSS பகுப்பாய்வு + A3 PDF",
    },
    screenshot: "/projects/deliverable-crp-poster.jpg",
    deliverables: [
      {
        src: "/projects/deliverable-crp-poster.jpg",
        title: {
          en: "A3 Academic Research Poster — T. Thaparithan",
          ta: "A3 கல்வி ஆராய்ச்சி சுவரொட்டி — T. தபரிதன்",
        },
        caption: {
          en: "Official HND Computing Research Project poster presenting the Literature Review, Research Onion methodology, Sampling Table (N=150, n=129), Conceptual Framework, and Hypotheses (H1–H3).",
          ta: "ஆய்விலக்கியம், Research Onion முறைமை, மாதிரி அட்டவணை (N=150, n=129), கருத்தியல் கட்டமைப்பு மற்றும் கருதுகோள்களை (H1–H3) விளக்கும் அதிகாரப்பூர்வ A3 ஆராய்ச்சி சுவரொட்டி.",
        },
        pdfUrl: "/assets/Thaparithan-Website-Security-Research-Poster.pdf",
      },
    ],
    featured: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Titled 'The Impact of Website Security Management on Website Security Effectiveness — Special Reference to Government IT Supportive Staffs in Batticaloa District, Eastern Province, Sri Lanka', this Pearson HND Unit 16 Computing Research Project bridges my Cybersecurity foundation with my upcoming Data Science Top-Up and long-term PhD research ambitions.",
        ta: "மட்டக்களப்பு மாவட்ட அரச கல்வித் துறை IT பணியாளர்களை மையமாகக் கொண்டு மேற்கொள்ளப்பட்ட இந்த Pearson HND ஆராய்ச்சித் திட்டம், எனது இணையப் பாதுகாப்பு அறிவையும் வரவிருக்கும் Data Science Top-Up மற்றும் PhD ஆராய்ச்சி இலக்கையும் நேரடியாக இணைக்கிறது.",
      },
      problem: {
        en: "Government educational websites manage sensitive student, staff, examination, and financial data and face escalating defacement and web attacks, yet empirical evidence evaluating VA, Patch Management, and WAF effectiveness across Batticaloa District government education IT staff was absent (Population Gap).",
        ta: "அரச கல்வி இணையதளங்கள் முக்கிய மாணவர் மற்றும் தேர்வுத் தரவுகளைக் கையாள்கின்றன; ஆனால் மட்டக்களப்பு மாவட்ட அரச கல்வித் துறை IT பணியாளர்களிடையே இணையப் பாதுகாப்பு மேலாண்மையின் திறன் குறித்த நேரடித் தரவுசார் ஆய்வு முன்னர் மேற்கொள்ளப்படவில்லை.",
      },
      objectives: [
        {
          en: "Evaluate the empirical relationship between Vulnerability Assessment (H1), Patch Management (H2), and Web Application Firewall adoption (H3) on Website Security Effectiveness.",
          ta: "Vulnerability Assessment (H1), Patch Management (H2) மற்றும் WAF (H3) ஆகியவை இணையதளப் பாதுகாப்புத் திறனுடன் கொண்டுள்ள தொடர்பை ஆய்வு செய்தல்.",
        },
        {
          en: "Design a rigorous 25-item Likert survey grounded in Saunders' Research Onion (Positivism, Deductive, Survey, Mono-Method, Cross-Sectional).",
          ta: "Saunders' Research Onion (Positivism, Deductive, Survey, Mono-Method, Cross-Sectional) அடிப்படையில் 25-வினா ஆய்வை வடிவமைத்தல்.",
        },
        {
          en: "Conduct end-to-end statistical testing in IBM SPSS Statistics across 129 respondents sampled from 150 government education institutions.",
          ta: "150 கல்வி நிறுவனங்களிலிருந்து தேர்ந்தெடுக்கப்பட்ட 129 பதிலாளர்களின் தரவுகளை IBM SPSS மூலம் புள்ளியியல் சோதனை செய்தல்.",
        },
      ],
      features: [
        {
          en: "Structured Sampling Design (Krejcie & Morgan): Stratified across Universities & Colleges (N=48, n=44), Zonal Offices (N=20, n=19), and Schools (N=82, n=66).",
          ta: "பல்கலைக்கழகங்கள் & கல்லூரிகள் (n=44), வலயக் கல்வி அலுவலகங்கள் (n=19) மற்றும் பாடசாலைகள் (n=66) என மொத்தம் n=129 மாதிரி வடிவமைப்பு.",
        },
        {
          en: "Full IBM SPSS Statistical Suite: Descriptive Statistics, Reliability & Factor Analysis, Normality/Dependent Variable checks, Pearson Correlation, and Multiple Regression Analysis.",
          ta: "முழுமையான IBM SPSS பகுப்பாய்வு: விவரணப் புள்ளியியல், நம்பகத்தன்மை & காரணி பகுப்பாய்வு, தொடர்பு மற்றும் பின்னடைவுப் பகுப்பாய்வு.",
        },
        {
          en: "Ethical Research Governance: Anonymous data collection with informed consent and Participant Information Sheet protocols.",
          ta: "தனிப்பட்ட விவரங்களைப் பாதுகாத்து, ஒப்புதல் படிவத்துடன் கூடிய நெறிமுறை ஆராய்ச்சி நடைமுறை.",
        },
        {
          en: "Conference-Style A3 Research Poster & Viva Defense Deck communicating statistical findings visually.",
          ta: "ஆராய்ச்சி முடிவுகளைத் தெளிவாகக் காட்சிப்படுத்தும் A3 கல்வி சுவரொட்டி மற்றும் Viva விளக்கக்காட்சி.",
        },
      ],
      techStack: [
        { layer: "Statistical Software", items: ["IBM SPSS Statistics 25", "Microsoft Excel"] },
        { layer: "Research Methodology", items: ["Research Onion (Positivism)", "Deductive Survey", "Hypothesis Testing (H1–H3)"] },
        { layer: "Cybersecurity Scope", items: ["Vulnerability Assessment (VA)", "Patch Management (PM)", "Web Application Firewall (WAF)"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Literature Review & Conceptual Framework", ta: "ஆய்விலக்கியம் & கருத்தியல் கட்டமைப்பு" },
          summary: {
            en: "Synthesized 2016–2026 IEEE/ACM/cybersecurity journals to define three sub-independent variables (VA, PM, WAF) and hypotheses H1–H3.",
            ta: "2016–2026 IEEE/ACM ஆராய்ச்சிக் கட்டுரைகளை ஆய்வு செய்து VA, PM, WAF மாறிகளையும் H1–H3 கருதுகோள்களையும் வரையறுத்தேன்.",
          },
        },
        {
          phase: { en: "Primary Data Collection (n = 129)", ta: "முதன்மைத் தரவு சேகரிப்பு (n = 129)" },
          summary: {
            en: "Administered an ethical, structured 25-question survey instrument across Batticaloa District government education IT supportive staff.",
            ta: "மட்டக்களப்பு மாவட்ட அரச கல்வி IT பணியாளர்களிடம் 25-வினா ஆய்வுப் படிவம் மூலம் 129 பதில்களைச் சேகரித்தேன்.",
          },
        },
        {
          phase: { en: "IBM SPSS Modeling & A3 Poster Defense", ta: "IBM SPSS பகுப்பாய்வு & A3 சுவரொட்டி" },
          summary: {
            en: "Executed reliability, factor, correlation, and regression analyses in IBM SPSS and presented an A3 academic poster and viva defense.",
            ta: "IBM SPSS மூலம் நம்பகத்தன்மை, தொடர்பு & பின்னடைவு சோதனைகளைச் செய்து A3 சுவரொட்டி & Viva விளக்கத்தை வழங்கினேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Achieving statistically valid stratified sampling across geographically distributed schools, zonal offices, and higher-education institutions while preserving respondent anonymity.",
          ta: "பல்வேறு கல்வி நிறுவனங்களிலும் பரவியுள்ள IT பணியாளர்களிடம் தனிப்பட்ட ரகசியத்தைப் பேணி சரியான புள்ளியியல் மாதிரியைச் சேகரிப்பது.",
        },
      ],
      solutions: [
        {
          en: "Applied a two-stage cluster + simple random sampling framework (Krejcie & Morgan) paired with anonymous digital survey collection and standardized SPSS coding.",
          ta: "இரு-கட்ட மாதிரி முறையையும், அடையாளம் மறைக்கப்பட்ட டிஜிட்டல் படிவத்தையும், சீரான SPSS குறியீட்டையும் பயன்படுத்தினேன்.",
        },
      ],
    },
  },

  // =========================================================================
  // UPGRADED DATA ANALYTICS & NEW PYTHON / JAVA / UX / NETWORK / SECURITY WORKS
  // =========================================================================
  {
    slug: "thurai-hardware-data-analysis",
    title: "Thurai Hardware — Commercial Data Cleaning & Power BI Analytics",
    tagline: {
      en: "8-Table Commercial Dataset Cleaning, EDA & Executive Power BI Business Dashboard",
      ta: "8-அட்டவணை வணிகத் தரவு சுத்திகரிப்பு, EDA & Power BI வணிகப் பகுப்பாய்வுப் பலகம்",
    },
    description: {
      en: "An applied Business Process Support (Unit 17) data analytics project transforming raw multi-table retail records for Thurai Hardware Shop (Customers, Employees, Inventory, Purchase Orders, Returns, Sales, Suppliers, Transactions) into cleaned datasets and an interactive Power BI executive dashboard tracking revenue, inventory risk, and payment trends.",
      ta: "துரை ஹார்டுவேர் வணிகத்தின் 8 அட்டவணை மூலத் தரவுகளைச் சுத்திகரித்து, வருவாய் போக்கு, தயாரிப்பு வகை விற்பனை, இருப்பு அபாயம் மற்றும் கட்டண முறைகளைக் காட்டும் Power BI பகுப்பாய்வுப் பலகத்தை உருவாக்கிய திட்டம்.",
    },
    category: "Data & Analytics",
    technologies: [
      "Power BI",
      "Microsoft Excel",
      "Data Cleaning",
      "EDA",
      "Relational Modeling",
      "Business Process Support",
    ],
    platformBadges: ["Power BI (.pbix)", "8 Relational Tables", "Excel Cleaning"],
    proofHighlight: {
      en: "8 relational retail tables · Live Power BI KPI & inventory risk model",
      ta: "8 தொடர்பு அட்டவணைகள் · Power BI KPI & இருப்பு அபாயப் பலகம்",
    },
    screenshot: "/projects/real-thurai-hardware.jpg",
    deliverables: [
      {
        src: "/projects/deliverable-thurai-powerbi.jpg",
        title: {
          en: "Thurai Hardware Shop — Live Power BI Business Overview Dashboard",
          ta: "துரை ஹார்டுவேர் — Power BI வணிகப் பகுப்பாய்வுப் பலகம்",
        },
        caption: {
          en: "Actual Power BI Desktop dashboard visualizing KPIs (Revenue, Sales, Customers, Returns, Low Stock Risk), Monthly Revenue Trend, Revenue by Product Category, Inventory Risk Summary, and Payment Method Distribution across 8 modeled tables.",
          ta: "8 தரவு அட்டவணைகளை இணைத்து வருவாய், விற்பனை, வாடிக்கையாளர்கள், இருப்பு அபாயம் மற்றும் கட்டண முறைகளைக் காட்சிப்படுத்தும் உண்மையான Power BI பலகம்.",
        },
      },
    ],
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Built for Pearson HND Unit 17 (Business Process Support), this project transformed messy commercial records for Thurai Hardware Shop (`BPS_HardwareShop_RawData.xlsx` → `BPS_Cleaned_Data.xlsx`) into a clean 8-table relational data model powering an executive Power BI Desktop dashboard (`dashboard.pbix`).",
        ta: "Pearson HND Business Process Support பாடத்திற்காக உருவாக்கப்பட்ட இத்திட்டம், துரை ஹார்டுவேரின் மூல எக்செல் தரவுகளை 8 தொடர்புடைய அட்டவணைகளாகச் சுத்திகரித்து Power BI வணிகப் பகுப்பாய்வுப் பலகத்தை உருவாக்கியது.",
      },
      problem: {
        en: "Raw retail hardware spreadsheets contained inconsistent categories, missing values, formatting anomalies, and disconnected operational tables that prevented management from spotting low-stock risks and revenue drivers.",
        ta: "மூல வணிக விரிதாள்களில் இருந்த முரண்பாடுகள், விடுபட்ட தரவுகள் மற்றும் தனித்தனி அட்டவணைகள் காரணமாக விற்பனை மற்றும் இருப்பு அபாயங்களைத் துல்லியமாக அறிய முடியவில்லை.",
      },
      objectives: [
        {
          en: "Audit, clean, and standardize 8 operational retail tables (Customers, Employees, Inventory, Purchase Orders, Returns, Sales, Suppliers, Transactions).",
          ta: "வாடிக்கையாளர்கள், ஊழியர்கள், இருப்பு, கொள்முதல், திருப்பி அனுப்புதல், விற்பனை, வழங்குநர்கள் & பரிவர்த்தனைகள் ஆகிய 8 அட்டவணைகளைச் சுத்திகரித்தல்.",
        },
        {
          en: "Design an interactive Power BI dashboard surfacing KPI trends, category revenue, inventory risk tiers, and payment-method distributions.",
          ta: "வருவாய் போக்கு, வகை வாரியான விற்பனை, இருப்பு அபாய நிலைகள் மற்றும் கட்டண முறைகளைக் காட்டும் Power BI பலகத்தை உருவாக்குதல்.",
        },
      ],
      features: [
        {
          en: "8-Table Relational Model connecting Customers, Sales, Inventory, Suppliers, Purchase Orders, Employees, Returns, and Transactions.",
          ta: "8 வணிக அட்டவணைகளை இணைக்கும் தொடர்புத் தரவு மாதிரி.",
        },
        {
          en: "Executive KPI Bar tracking Total Revenue, Total Sales, Active Customers, Returns, and Critical Low-Stock Item alerts.",
          ta: "மொத்த வருவாய், விற்பனை, வாடிக்கையாளர்கள், திருப்பி அனுப்புதல் மற்றும் குறைந்த இருப்பு எச்சரிக்கை KPI அட்டைகள்.",
        },
        {
          en: "Interactive Visual Breakdowns: Daily/Monthly Revenue Trend, Product Category bar ranking, Inventory Risk donut, and Payment Method distribution.",
          ta: "மாதாந்திர வருவாய் போக்கு, தயாரிப்பு வகை விற்பனை, இருப்பு அபாய விளக்கப்படம் மற்றும் கட்டண முறைப் பகுப்பாய்வு.",
        },
        {
          en: "Full Business Process Artifacts: ERD, Level-0 & Level-1 DFDs, Process Flowcharts, and Project Gantt Charts.",
          ta: "ERD, DFD (Level 0 & 1), செயல்முறை வரைபடங்கள் மற்றும் Gantt அட்டவணை ஆவணங்கள்.",
        },
      ],
      techStack: [
        { layer: "BI & Analytics", items: ["Power BI Desktop (.pbix)", "Microsoft Excel (Advanced)", "Data Cleaning", "EDA"] },
        { layer: "Process Modeling", items: ["ERD", "DFD (Level 0/1)", "Flowcharts", "Gantt Scheduling"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Raw Data Audit & Cleaning", ta: "மூலத் தரவு தணிக்கை & சுத்திகரிப்பு" },
          summary: {
            en: "Cleaned missing values, standardized data types, and reconciled keys across all 8 hardware retail tables.",
            ta: "8 அட்டவணைகளிலும் விடுபட்ட தரவுகள் மற்றும் வடிவப் பிழைகளைச் சீர்செய்து சுத்தமான தரவுத்தொகுப்பை உருவாக்கினேன்.",
          },
        },
        {
          phase: { en: "Relational Modeling & Power BI Build", ta: "தரவு மாதிரி & Power BI உருவாக்கம்" },
          summary: {
            en: "Modeled table relationships in Power BI Desktop and designed an executive overview page with date-range filtering and risk-tier highlights.",
            ta: "Power BI-இல் அட்டவணைத் தொடர்புகளை அமைத்து தேதி வடிகட்டி மற்றும் அபாய நிலை விளக்கப்படங்களை உருவாக்கினேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Preserving transactional reconciliation while cleaning irregular dates, category typos, and cross-table references.",
          ta: "தேதி மற்றும் வகைப் பிழைகளைத் திருத்தும்போது பரிவர்த்தனைக் கணக்குகளின் துல்லியத்தைப் பாதுகாப்பது.",
        },
      ],
      solutions: [
        {
          en: "Applied repeatable Excel cleaning stages with before/after row-count and revenue cross-checks before loading into Power BI.",
          ta: "Power BI-இல் ஏற்றுவதற்கு முன் ஒவ்வொரு சுத்திகரிப்புப் படியிலும் மொத்தக் கணக்குகளை ஒப்பிட்டுச் சரிபார்த்தேன்.",
        },
      ],
    },
  },
  {
    slug: "dream-book-shop-cli-analytics",
    title: "Dream Book Shop — Modular Python CLI Data Analytics System",
    tagline: {
      en: "SOLID OOP Python Data Pipeline, Strategy Analyzers & Visualization Engine (APDP)",
      ta: "SOLID OOP Python தரவுப் பகுப்பாய்வு & காட்சிப்படுத்தல் CLI அமைப்பு (APDP)",
    },
    description: {
      en: "A modular Python command-line data analysis application engineered for Pearson HND Unit 20 (Advanced Programming Design Patterns) — combining DataLoader, DataValidator, DataCleaner, polymorphic Strategy Analyzers, and pluggable Matplotlib Visualizers to analyze a real 481 KB bookstore publication dataset.",
      ta: "Pearson HND Unit 20 (APDP) பாடத்திற்காக உருவாக்கப்பட்ட Python CLI தரவுப் பகுப்பாய்வு மென்பொருள் — DataLoader, DataValidator, DataCleaner மற்றும் Strategy Design Pattern அடிப்படையிலான பகுப்பாய்வு & வரைபடக் கூறுகளுடன் 481 KB புத்தகத் தரவுத்தொகுப்பை ஆய்வு செய்கிறது.",
    },
    category: "Data & Analytics",
    technologies: [
      "Python",
      "OOP & Design Patterns",
      "Data Cleaning",
      "UML Architecture",
      "CLI Analytics",
      "Data Visualization",
    ],
    platformBadges: ["Python OOP", "Strategy Pattern", "UML Verified"],
    screenshot: "/projects/real-dream-books.jpg",
    deliverables: [
      {
        src: "/projects/deliverable-apdp-uml.jpg",
        title: {
          en: "Dream Book Shop — Full UML Class Architecture Diagram",
          ta: "Dream Book Shop — முழுமையான UML வகுப்புக் கட்டமைப்பு வரைபடம்",
        },
        caption: {
          en: "Complete object-oriented class architecture showing DataLoader, DataValidator, DataCleaner, CLI Application controller, abstract Analyzer subclasses, and polymorphic VisualizationService components.",
          ta: "DataLoader, DataValidator, DataCleaner, Analyzer மற்றும் VisualizationService ஆகியவற்றின் OOP வடிவமைப்பைக் காட்டும் UML வரைபடம்.",
        },
      },
    ],
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Built for Unit 20 (Advanced Programming Design Patterns), this Python CLI application processes Dream Book Shop's multi-thousand-row bibliographic dataset (`Dataset Books.csv`) using clean SOLID principles and interchangeable Analyzer and Visualizer classes.",
        ta: "Unit 20 (APDP) பாடத்திற்காக உருவாக்கப்பட்ட இந்த Python CLI அமைப்பு, `Dataset Books.csv` தரவுத்தொகுப்பை SOLID கொள்கைகள் மற்றும் தனித்தனி Analyzer/Visualizer வகுப்புகள் மூலம் பகுப்பாய்வு செய்கிறது.",
      },
      problem: {
        en: "Monolithic data-analysis scripts break easily when new analytical questions or chart formats are introduced and often mix data-cleaning code with presentation logic.",
        ta: "ஒரே கோப்பில் எழுதப்படும் தரவுப் பகுப்பாய்வு நிரல்கள் புதிய பகுப்பாய்வுகளைச் சேர்க்கும்போது பராமரிக்கக் கடினமாக மாறுகின்றன.",
      },
      objectives: [
        {
          en: "Decouple ingestion (`DataLoader`), validation (`DataValidator`), cleaning (`DataCleaner`), analytics (`Analyzer`), and chart rendering (`VisualizationService`).",
          ta: "தரவு ஏற்றம், சரிபார்ப்பு, சுத்திகரிப்பு, பகுப்பாய்வு மற்றும் வரைபட உருவாக்கத்தைத் தனித்தனி OOP கூறுகளாகப் பிரித்தல்.",
        },
        {
          en: "Support 8 specialized publication analyses including publication trends, top authors by decade, language distribution, missing ISBN audits, and publisher diversity.",
          ta: "வெளியீட்டுப் போக்குகள், தசாப்த வாரியான சிறந்த எழுத்தாளர்கள், மொழிப் பகிர்வு மற்றும் ISBN தணிக்கை உட்பட 8 சிறப்புப் பகுப்பாய்வுகளை வழங்குதல்.",
        },
      ],
      features: [
        {
          en: "Dedicated Validation & Cleaning Layer: column verification, missing-value & duplicate BNB ID auditing, publisher/language standardization, and quality summaries.",
          ta: "தரவு சரிபார்ப்பு & சுத்திகரிப்பு அடுக்கு: நகல் நீக்கம், வெளியீட்டாளர்/மொழி சீராக்கம் மற்றும் தரச் சுருக்கம்.",
        },
        {
          en: "Polymorphic Strategy Analyzers: PublicationTrendAnalyzer, AuthorAnalyzer, LanguageAnalyzer, PublisherAnalyzer, ISBNAnalyzer, YearByLanguageAnalyzer, TopAuthorsByDecadeAnalyzer, and PublisherDiversityPerYearAnalyser.",
          ta: "Strategy Pattern அடிப்படையிலான 8 தனித்தனி பகுப்பாய்வு வகுப்புகள்.",
        },
        {
          en: "Modular Visualization Service: Line, Multi-Line, Color Bar, Horizontal Bar, Decade Author Bar, and Missing-ISBN Pie visualizers.",
          ta: "வரி, பட்டை, வட்ட மற்றும் பல-வரி வரைபடங்களுக்கான தனிப்பயன் காட்சிப்படுத்தல் சேவை.",
        },
      ],
      techStack: [
        { layer: "Language & Patterns", items: ["Python", "SOLID OOP", "Strategy Pattern", "Controller Architecture"] },
        { layer: "Data & Design", items: ["CSV Data Pipeline", "Data Cleaning & Validation", "UML Class Modeling"] },
      ],
      developmentProcess: [
        {
          phase: { en: "UML & Design Pattern Specification", ta: "UML & வடிவமைப்பு முறைமை" },
          summary: {
            en: "Architected abstract Analyzer and VisualizationService interfaces in Draw.io UML before coding so new metrics plug in without modifying existing classes.",
            ta: "புதிய பகுப்பாய்வுகளை எளிதாக இணைக்கக்கூடிய UML வகுப்புக் கட்டமைப்பை முதலில் வடிவமைத்தேன்.",
          },
        },
        {
          phase: { en: "Python CLI Pipeline & Presentation", ta: "Python CLI உருவாக்கம் & விளக்கக்காட்சி" },
          summary: {
            en: "Implemented validation, cleaning, interactive CLI menus, and executive analytical slides for Dream Book Shop.",
            ta: "சரிபார்ப்பு, சுத்திகரிப்பு, CLI பட்டியல் மற்றும் பகுப்பாய்வு விளக்கக்காட்சியை உருவாக்கினேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Handling inconsistent historical publication years, missing ISBN values, and varied publisher strings cleanly across a 481 KB dataset.",
          ta: "481 KB புத்தகத் தரவில் இருந்த முரண்பட்ட ஆண்டுகள், விடுபட்ட ISBN எண்கள் மற்றும் வெளியீட்டாளர் பெயர்களைச் சீராக்குவது.",
        },
      ],
      solutions: [
        {
          en: "Isolated all normalization rules inside `DataCleaner` with explicit `DataValidator` quality checks before passing DataFrames to any analyzer.",
          ta: "அனைத்து சீராக்கல் விதிகளையும் `DataCleaner` மற்றும் `DataValidator` வகுப்புகளில் தனிமைப்படுத்தித் தரவுத் தரத்தை உறுதிசெய்தேன்.",
        },
      ],
    },
  },
  {
    slug: "clinic-appointment-dsa-java",
    title: "Clinic Appointment & Waiting List System (DSA System 2.0)",
    tagline: {
      en: "Pure Java OOP Healthcare Scheduler with Custom Linked-List Queue & Algorithm Analysis",
      ta: "தனிப்பயன் Linked-List காத்திருப்பு வரிசை & Java OOP மருத்துவமனை முன்பதிவு அமைப்பு",
    },
    description: {
      en: "A pure Java Data Structures & Algorithms system built for Pearson HND Unit 19 (DSA) — modeling doctors, patients, receptionists, 10-slot appointment capacity limits, and a hand-coded Linked List WaitingList (`WaitingList$Node`) alongside comparative analysis of Dijkstra, Bellman-Ford, and sorting algorithms.",
      ta: "Pearson HND Unit 19 (DSA) பாடத்திற்காக உருவாக்கப்பட்ட Java OOP மருத்துவமனை முன்பதிவு அமைப்பு — மருத்துவர்கள், நோயாளிகள், 10-இட வரம்பு மேலாண்மை மற்றும் சொந்தமாக எழுதப்பட்ட Linked List (`WaitingList$Node`) காத்திருப்பு வரிசையுடன்.",
    },
    category: "Academic Projects",
    technologies: [
      "Java",
      "Data Structures",
      "Custom Linked List",
      "OOP",
      "Dijkstra & Bellman-Ford",
      "Sorting Analysis",
    ],
    platformBadges: ["Java OOP", "Custom LinkedList", "Unit 19 DSA"],
    screenshot: "/projects/real-clinic-dsa.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "DSA System 2.0 demonstrates core computer-science mastery in Java without relying on external frameworks. Built around clean domain classes (`Doctor`, `Patient`, `Appointment`, `Receptionist`, `DemoDatabase`, `WaitingList`, `Main`), it enforces per-doctor slot limits and dynamically promotes patients from a custom linked-list waiting queue when cancellations occur.",
        ta: "DSA System 2.0 என்பது வெளிப்புற நூலகங்களின்றி தூய Java-வில் உருவாக்கப்பட்ட கணினி அறிவியல் தரவுக் கட்டமைப்புத் திட்டமாகும். மருத்துவர் நேர இடங்கள் நிரம்பும்போது தனிப்பயன் Linked List காத்திருப்பு வரிசை மூலம் நோயாளிகளை நிர்வகிக்கிறது.",
      },
      problem: {
        en: "Clinics with strict daily appointment caps face manual booking chaos whenever patients cancel or reschedule, risking missed slots and unfair waiting-list order.",
        ta: "மருத்துவமனைகளில் தினசரி முன்பதிவு வரம்பு நிரம்பிய பின் ஏற்படும் ரத்து மற்றும் மாற்றங்களைக் கையால் நிர்வகிப்பது குழப்பத்தை ஏற்படுத்துகிறது.",
      },
      objectives: [
        {
          en: "Implement a custom node-based Linked List (`WaitingList$Node`) for FIFO waiting-list management without wrapping built-in Java collections.",
          ta: "Java உள்ளமைக்கப்பட்ட சேகரிப்புகளைச் சாராமல் சொந்தமாக Linked List (`WaitingList$Node`) காத்திருப்பு வரிசையை எழுதுதல்.",
        },
        {
          en: "Build an interactive, input-validated Java CLI for booking, cancellation, doctor lookup, and automated waiting-list promotion.",
          ta: "பிழை-பாதுகாப்பான Java CLI மூலம் முன்பதிவு, ரத்து மற்றும் தானியங்கி காத்திருப்பு வரிசை முன்னேற்றத்தைச் செயல்படுத்துதல்.",
        },
        {
          en: "Analyze time/space complexity of stacks, linked lists, sorting algorithms (Bubble, Insertion, Selection, Merge), and shortest-path algorithms (Dijkstra vs Bellman-Ford).",
          ta: "Stack, Linked List, வரிசைப்படுத்தல் (Sorting) மற்றும் குறுகிய பாதை (Dijkstra, Bellman-Ford) வழிமுறைகளின் நேரச் சிக்கல்தன்மையைப் பகுப்பாய்வு செய்தல்.",
        },
      ],
      features: [
        {
          en: "Custom Linked-List Waiting Queue (`WaitingList.java`) supporting enqueue, dequeue, traversal, and slot-capacity overflow handling.",
          ta: "தனிப்பயன் Linked List காத்திருப்பு வரிசை (`WaitingList.java`) மற்றும் 10-இட வரம்பு மேலாண்மை.",
        },
        {
          en: "Clean Multi-Class Java OOP Design (`Main`, `Receptionist`, `Doctor`, `Patient`, `Appointment`, `DemoDatabase`) pre-seeded with demo records.",
          ta: "தெளிவான 7-வகுப்பு Java OOP வடிவமைப்பு மற்றும் சோதனைத் தரவுத்தளம் (`DemoDatabase`).",
        },
        {
          en: "Safe Input Handling & CLI Controller preventing numeric/type exceptions during receptionist or patient interactions.",
          ta: "தவறான உள்ளீடுகளில் நிரல் செயலிழக்காத பாதுகாப்பான CLI உள்ளீட்டுச் சரிபார்ப்பு.",
        },
      ],
      techStack: [
        { layer: "Core Implementation", items: ["Java", "Custom Linked List", "OOP", "CLI Controller"] },
        { layer: "Algorithmic Study", items: ["Stack Call Frames", "Merge/Insertion/Selection/Bubble Sort", "Dijkstra", "Bellman-Ford"] },
      ],
      developmentProcess: [
        {
          phase: { en: "ADT & Data Structure Design", ta: "தரவுக் கட்டமைப்பு வடிவமைப்பு" },
          summary: {
            en: "Designed abstract data type specifications for the custom node-based WaitingList and appointment booking constraints.",
            ta: "காத்திருப்பு வரிசை மற்றும் முன்பதிவு வரம்புகளுக்கான ADT கட்டமைப்பை வடிவமைத்தேன்.",
          },
        },
        {
          phase: { en: "Java Implementation & Complexity Evaluation", ta: "Java உருவாக்கம் & சிக்கல்தன்மை ஆய்வு" },
          summary: {
            en: "Compiled and tested the 7-class Java system with demo data alongside Big-O benchmarking of sorting and graph algorithms.",
            ta: "7-வகுப்பு Java அமைப்பை உருவாக்கிச் சோதித்ததுடன், வரிசைப்படுத்தல் & வரைபட வழிமுறைகளின் Big-O பகுப்பாய்வையும் நிறைவு செய்தேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Handling pointer updates cleanly in custom Linked List insertion/removal edge cases (empty list, head removal, full capacity transitions).",
          ta: "தனிப்பயன் Linked List-இல் காலியான வரிசை மற்றும் தலைப்பு நீக்கத்தின்போது pointer இணைப்புகளைப் பிழையின்றி நிர்வகித்தல்.",
        },
      ],
      solutions: [
        {
          en: "Encapsulated all node pointer mutations inside `WaitingList` methods and verified transitions with preloaded 9-record boundary demo datasets.",
          ta: "அனைத்து node மாற்றங்களையும் `WaitingList` வகுப்பிற்குள் பாதுகாப்பாக இணைத்து 9-பதிவு எல்லைச் சோதனைகள் மூலம் உறுதிப்படுத்தினேன்.",
        },
      ],
    },
  },
  {
    slug: "eco-tourism-ux-case-study",
    title: "Eco-Tourism Digital Experience — UX/UI Case Study",
    tagline: {
      en: "End-to-End User Experience Research, Sketches, Wireframes & Interface System (UIED)",
      ta: "சுற்றுச்சூழல் சுற்றுலா UX/UI வடிவமைப்பு ஆய்வு, Wireframes & இடைமுக அமைப்பு",
    },
    description: {
      en: "A comprehensive User Interface & Experience Design (UIED) case study for an Eco-Tourism digital platform — applying Peter Morville's UX Honeycomb principles across user personas, hand-drawn concept sketches, low/high-fidelity wireframes, and 31 interface evaluation visuals.",
      ta: "சுற்றுச்சூழல் சுற்றுலாத் தளத்திற்கான முழுமையான UX/UI வடிவமைப்பு ஆய்வு — பயனர் ஆய்வு, கைவரைவுகள், wireframes மற்றும் 31 இடைமுக வடிவமைப்புத் திரைகளைக் கொண்டது.",
    },
    category: "Web Applications",
    technologies: [
      "UI/UX Design",
      "Figma",
      "Wireframing",
      "User Research",
      "UX Honeycomb",
      "Prototyping",
    ],
    platformBadges: ["UX Case Study", "Wireframes + UI", "31 Visual Screens"],
    screenshot: "/projects/real-eco-tourism.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Developed for Pearson HND Semester 3 (User Interface & Experience Design), this case study demonstrates human-centered design discipline — moving systematically from eco-traveler pain points and UX Honeycomb benchmarks (Useful, Usable, Desirable, Findable, Accessible, Credible, Valuable) to structured wireframes and high-fidelity interfaces.",
        ta: "Pearson HND மூன்றாம் செமஸ்டர் UIED பாடத்திற்காக உருவாக்கப்பட்ட இந்த UX ஆய்வு, சுற்றுச்சூழல் பயணிகளின் தேவைகளிலிருந்து தொடங்கி கைவரைவுகள், wireframes மற்றும் முழு இடைமுக வடிவமைப்பு வரை மனித-மைய வடிவமைப்பு அணுகுமுறையை வெளிப்படுத்துகிறது.",
      },
      problem: {
        en: "Eco-tourism booking portals are often cluttered with dense text, unclear sustainability verification, and confusing mobile booking steps that discourage nature travelers.",
        ta: "சுற்றுச்சூழல் சுற்றுலா இணையதளங்கள் பெரும்பாலும் சிக்கலான வடிவமைப்பு மற்றும் தெளிவற்ற முன்பதிவு படிகளைக் கொண்டிருப்பதால் பயணிகளுக்குச் சிரமமாக உள்ளன.",
      },
      objectives: [
        {
          en: "Apply the 7 UX Honeycomb principles (Useful, Usable, Desirable, Findable, Accessible, Credible, Valuable) to eco-travel discovery.",
          ta: "7 UX Honeycomb கொள்கைகளைச் சுற்றுச்சூழல் சுற்றுலாத் தேடல் அனுபவத்தில் நடைமுறைப்படுத்துதல்.",
        },
        {
          en: "Iterate visually from paper concept sketches through structured wireframes to cohesive high-fidelity interface screens.",
          ta: "காகிதக் கைவரைவுகள் முதல் தெளிவான wireframes மற்றும் இறுதி இடைமுகத் திரைகள் வரை படிப்படியாக வடிவமைத்தல்.",
        },
      ],
      features: [
        {
          en: "User-Centered Research & Information Architecture aligned with accessibility and findability standards.",
          ta: "அணுகல்தன்மை மற்றும் எளிதில் தேடக்கூடிய தகவல் கட்டமைப்புடன் கூடிய பயனர் ஆய்வு.",
        },
        {
          en: "Complete Visual Progression: concept sketches, low-fidelity wireframes, 31 interface design frames, and an executive UX Case Study presentation deck.",
          ta: "கைவரைவுகள், wireframes, 31 இடைமுகத் திரைகள் மற்றும் முழுமையான UX விளக்கக்காட்சி.",
        },
      ],
      techStack: [
        { layer: "UX Process", items: ["UX Honeycomb", "Paper Sketching", "Wireframing", "Usability Evaluation"] },
        { layer: "Design Tools", items: ["Figma", "Presentation Deck", "Accessibility Contrast Design"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Discovery & Sketching", ta: "ஆய்வு & கைவரைவுகள்" },
          summary: {
            en: "Mapped eco-traveler goals, sustainability trust cues, and initial low-friction screen sketches.",
            ta: "சுற்றுலாப் பயணிகளின் தேவைகள் மற்றும் எளிய திரைக் கைவரைவுகளை உருவாக்கினேன்.",
          },
        },
        {
          phase: { en: "Wireframes & High-Fidelity Evaluation", ta: "Wireframes & இடைமுக மதிப்பீடு" },
          summary: {
            en: "Translated sketches into structured wireframes and cohesive interface mockups evaluated against accessibility criteria.",
            ta: "கைவரைவுகளை அணுகல்தன்மைத் தரங்களுடன் கூடிய முழுமையான இடைமுகத் திரைகளாக மேம்படுத்தினேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Balancing rich destination storytelling and eco-certification transparency without overwhelming mobile users.",
          ta: "விரிவான சுற்றுலாத் தகவல்களையும் சுற்றுச்சூழல் நம்பகத்தன்மையையும் மொபைல் திரையில் நெரிசலின்றி வழங்குவது.",
        },
      ],
      solutions: [
        {
          en: "Adopted progressive disclosure cards, high-contrast typography, and clear visual badges guided by UX Honeycomb evaluation.",
          ta: "படிப்படியான தகவல் அட்டைகள், தெளிவான நிற வேறுபாடு மற்றும் UX Honeycomb வழிகாட்டுதலைப் பயன்படுத்தினேன்.",
        },
      ],
    },
  },
  {
    slug: "redco-enterprise-network",
    title: "Redco Developments — Enterprise Network Architecture",
    tagline: {
      en: "Cisco Packet Tracer Multi-VLAN & Inter-VLAN Enterprise Topology Simulation",
      ta: "Cisco Packet Tracer பல-VLAN & Inter-VLAN நிறுவன வலையமைப்பு வடிவமைப்பு",
    },
    description: {
      en: "An enterprise network infrastructure blueprint built for Pearson HND Unit 02 (Networking) — featuring full Cisco Packet Tracer simulations (`Redco.pkt`, Inter-VLAN routing), IPv4 subnetting & IP tables, logical/physical architecture drawings, and an executive deployment presentation.",
      ta: "Pearson HND Unit 02 (Networking) பாடத்திற்காக Cisco Packet Tracer (`Redco.pkt`) கொண்டு உருவாக்கப்பட்ட நிறுவன வலையமைப்பு வடிவமைப்பு — Inter-VLAN வழித்தடம், IPv4 subnetting அட்டவணைகள் மற்றும் வலையமைப்பு வரைபடங்களுடன்.",
    },
    category: "Academic Projects",
    technologies: [
      "Cisco Packet Tracer",
      "Inter-VLAN Routing",
      "TCP/IP",
      "IP Subnetting",
      "LAN/WAN",
      "Router & Switch Config",
    ],
    platformBadges: ["Cisco Packet Tracer", "Inter-VLAN", "Unit 02 Networking"],
    screenshot: "/projects/real-redco-network.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Designed for Redco Developments under Pearson HND Unit 02 (Networking), this architecture specifies segmented departmental VLANs, Inter-VLAN routing, scalable IPv4 addressing plans, and end-to-end connectivity verified inside Cisco Packet Tracer (`Redco.pkt`).",
        ta: "Redco Developments நிறுவனத்திற்காக உருவாக்கப்பட்ட இந்த வலையமைப்புத் திட்டம், துறை வாரியான VLAN பிரிப்பு, Inter-VLAN வழித்தடம் மற்றும் IPv4 முகவரித் திட்டத்தை Cisco Packet Tracer-இல் முழுமையாகச் சோதித்து நிரூபிக்கிறது.",
      },
      problem: {
        en: "Flat, unsegmented corporate networks suffer from broadcast storms, weak departmental isolation, and poor scalability as new offices and staff devices connect.",
        ta: "பிரிப்பு இல்லாத சாதாரண நிறுவன வலையமைப்புகள் தரவு நெரிசல், பாதுகாப்புக் குறைபாடு மற்றும் விரிவாக்கச் சிக்கல்களை ஏற்படுத்துகின்றன.",
      },
      objectives: [
        {
          en: "Segment departmental traffic cleanly using switched VLANs and router-on-a-stick / Inter-VLAN routing.",
          ta: "VLAN பிரிப்பு மற்றும் Inter-VLAN வழித்தடம் மூலம் துறைகளின் தரவுப் போக்குவரத்தைப் பாதுகாப்பாக ஒழுங்கமைத்தல்.",
        },
        {
          en: "Calculate efficient IPv4 addressing & subnetting tables and verify live packet flow in Cisco Packet Tracer.",
          ta: "துல்லியமான IPv4 subnetting அட்டவணையைத் தயாரித்து Cisco Packet Tracer-இல் தரவுப் பரிமாற்றத்தைச் சரிபார்த்தல்.",
        },
      ],
      features: [
        {
          en: "Verified Cisco Packet Tracer Topologies (`Redco.pkt` + incremental Inter-VLAN simulation labs).",
          ta: "முழுமையாகச் சரிபார்க்கப்பட்ட Cisco Packet Tracer (`Redco.pkt`) வலையமைப்பு மாதிரிகள்.",
        },
        {
          en: "Structured IPv4 Addressing & Subnetting Tables paired with architectural Edraw network topology drawings.",
          ta: "கட்டமைக்கப்பட்ட IPv4 முகவரி அட்டவணைகள் மற்றும் Edraw வலையமைப்புக் கட்டமைப்பு வரைபடங்கள்.",
        },
      ],
      techStack: [
        { layer: "Simulation & Routing", items: ["Cisco Packet Tracer 8.2", "Inter-VLAN Routing", "Router/Switch CLI"] },
        { layer: "Protocols & Design", items: ["TCP/IP", "IPv4 Subnetting", "LAN/WAN Architecture", "EdrawMax"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Subnetting & Topology Design", ta: "Subnetting & கட்டமைப்பு வடிவமைப்பு" },
          summary: {
            en: "Planned departmental VLANs, IP ranges, gateway interfaces, and hardware selection for Redco Developments.",
            ta: "துறை வாரியான VLAN பிரிவுகள், IP வரம்புகள் மற்றும் வன்பொருள் தேவைகளைத் திட்டமிட்டேன்.",
          },
        },
        {
          phase: { en: "Cisco Packet Tracer Verification", ta: "Cisco Packet Tracer சோதனை" },
          summary: {
            en: "Configured routers, switches, trunk links, and endpoints in `Redco.pkt` and verified cross-VLAN ping and routing stability.",
            ta: "Router, Switch மற்றும் VLAN இணைப்புகளை அமைத்து முழுமையான இணைப்புச் சோதனைகளை மேற்கொண்டேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Ensuring zero routing loops or trunk misconfigurations across multiple VLAN sub-interfaces.",
          ta: "பல VLAN துணை-இடைமுகங்களில் வழித்தடப் பிழைகள் இன்றி இணைப்பை உறுதிசெய்தல்.",
        },
      ],
      solutions: [
        {
          en: "Validated every VLAN trunk, default gateway, and subnet mask step-by-step across progressive `.pkt` test builds.",
          ta: "படிப்படியான `.pkt` சோதனைக் கட்டமைப்புகள் மூலம் ஒவ்வொரு VLAN மற்றும் gateway அமைப்பையும் உறுதிசெய்தேன்.",
        },
      ],
    },
  },
  {
    slug: "colombo-advanced-college-security",
    title: "Colombo Advanced College — IT Security Assessment",
    tagline: {
      en: "Campus Cybersecurity Risk Assessment, Policy Design & Defense Architecture (Unit 05)",
      ta: "கல்வி நிறுவன இணையப் பாதுகாப்பு இடர் மதிப்பீடு & தற்காப்புக் கட்டமைப்பு",
    },
    description: {
      en: "An applied Information Security project for Pearson HND Unit 05 (Security) evaluating vulnerabilities, organizational risk exposure, security governance policies, and layered defense controls for Colombo Advanced College.",
      ta: "Pearson HND Unit 05 (Security) பாடத்திற்காக Colombo Advanced College-இன் பாதுகாப்பு அபாயங்கள், கொள்கை வடிவமைப்பு மற்றும் பல-அடுக்கு இணையப் பாதுகாப்புக் கட்டுப்பாடுகளை மதிப்பீடு செய்த திட்டம்.",
    },
    category: "Academic Projects",
    technologies: [
      "Cybersecurity",
      "Risk Assessment",
      "Security Policy",
      "CIA Triad",
      "Access Control",
      "Threat Mitigation",
    ],
    platformBadges: ["Unit 05 Security", "Risk & Policy", "Defense-in-Depth"],
    screenshot: "/projects/real-colombo-security.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Evaluates real-world institutional cybersecurity risks for Colombo Advanced College, recommending practical administrative, technical, and physical safeguards aligned with the CIA Triad (Confidentiality, Integrity, Availability).",
        ta: "Colombo Advanced College நிறுவனத்தின் இணையப் பாதுகாப்பு அபாயங்களை மதிப்பீடு செய்து CIA Triad அடிப்படையிலான நடைமுறைப் பாதுகாப்புத் தீர்வுகளை முன்வைத்த திட்டம்.",
      },
      problem: {
        en: "Educational campuses operate open student networks alongside sensitive administrative and academic databases, creating high exposure to phishing, unauthorized access, and malware.",
        ta: "கல்வி நிறுவனங்களில் மாணவர் வலையமைப்புகளும் முக்கிய நிர்வாகத் தரவுத்தளங்களும் இணைந்திருப்பதால் இணையத் தாக்குதல் அபாயம் அதிகமாக உள்ளது.",
      },
      objectives: [
        {
          en: "Identify institutional threat vectors and evaluate organizational risk severity.",
          ta: "நிறுவனத்தின் பாதுகாப்பு அச்சுறுத்தல்கள் மற்றும் அபாய நிலைகளைக் கண்டறிதல்.",
        },
        {
          en: "Propose a layered security policy covering access control, backup resilience, network segmentation, and incident response.",
          ta: "அணுகல் கட்டுப்பாடு, தரவு காப்புப்பிரதி, வலையமைப்புப் பிரிப்பு மற்றும் அவசரகாலப் பதிலளிப்புக் கொள்கைகளை வடிவமைத்தல்.",
        },
      ],
      features: [
        {
          en: "Comprehensive Threat & Risk Assessment tailored to campus IT environments.",
          ta: "கல்வி நிறுவன IT சூழலுக்கு ஏற்ற முழுமையான அச்சுறுத்தல் & இடர் மதிப்பீடு.",
        },
        {
          en: "Actionable Security Governance Policy & Executive Presentation (`IT_Security_Colombo_Advanced_College.pptx`).",
          ta: "செயல்படுத்தக்கூடிய பாதுகாப்புக் கொள்கை மற்றும் விளக்கக்காட்சித் தொகுப்பு.",
        },
      ],
      techStack: [
        { layer: "Security Domains", items: ["Risk Management", "Access Control (RBAC)", "Network Defense", "Security Policies"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Threat Modeling & Risk Matrix", ta: "அச்சுறுத்தல் & இடர் பகுப்பாய்வு" },
          summary: {
            en: "Mapped institutional assets, threat actors, and security gaps across campus operations.",
            ta: "நிறுவனச் சொத்துகள், தாக்குதல் வழிகள் மற்றும் பாதுகாப்பு இடைவெளிகளைப் பகுப்பாய்வு செய்தேன்.",
          },
        },
        {
          phase: { en: "Layered Safeguards & Governance", ta: "பல-அடுக்கு பாதுகாப்புக் கொள்கை" },
          summary: {
            en: "Produced security policies, mitigation controls, and stakeholder awareness recommendations.",
            ta: "நடைமுறை பாதுகாப்புக் கட்டுப்பாடுகள் மற்றும் விழிப்புணர்வு வழிகாட்டுதல்களைத் தொகுத்தேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Securing academic records tightly without obstructing daily student and lecturer productivity.",
          ta: "மாணவர்கள் மற்றும் விரிவுரையாளர்களின் தினசரிப் பயன்பாட்டைத் தடுக்காமல் கல்வித் தரவுகளைப் பாதுகாத்தல்.",
        },
      ],
      solutions: [
        {
          en: "Designed role-based segmentation separating guest/student Wi-Fi from administrative systems with clear authentication and backup policies.",
          ta: "பங்கு அடிப்படையிலான அணுகல் கட்டுப்பாடு மற்றும் தனிமைப்படுத்தப்பட்ட நிர்வாக வலையமைப்புக் கொள்கையை முன்வைத்தேன்.",
        },
      ],
    },
  },

  // =========================================================================
  // UPGRADED EXISTING ACADEMIC SOFTWARE PROJECTS
  // =========================================================================
  {
    slug: "velvet-for-vogue",
    title: "Velvet for Vogue",
    tagline: {
      en: "Full-Stack PHP & MySQL Luxury Fashion E-Commerce Platform + Admin Dashboard",
      ta: "PHP & MySQL ஆடை மின்-வணிக இணையதளம் + நிர்வாகப் பலகம்",
    },
    description: {
      en: "A full-stack academic fashion e-commerce web application built with PHP, MySQL (`velvet_vogue_db_2.sql`), HTML5, CSS3, and Bootstrap — featuring customer shopping workflows, category/product CRUD, order status tracking, role-protected Admin Dashboard, and 64 documented QA test screenshots.",
      ta: "PHP, MySQL, HTML5, CSS3 மற்றும் Bootstrap கொண்டு உருவாக்கப்பட்ட முழு-அடுக்கு ஆடை மின்-வணிகத் தளம் — தயாரிப்பு & வகை மேலாண்மை, ஆர்டர் கண்காணிப்பு, பாதுகாப்பான நிர்வாகப் பலகம் மற்றும் 64 சோதனைத் திரைக்காட்சிகளுடன்.",
    },
    category: "Academic Projects",
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "QA Testing"],
    platformBadges: ["PHP + MySQL", "Admin Dashboard", "64 QA Test Cases"],
    proofHighlight: {
      en: "PHP + MySQL · Role-guarded Admin UI · 64 documented QA tests",
      ta: "PHP + MySQL · பாதுகாப்பான நிர்வாகப் பலகம் · 64 QA சோதனைகள்",
    },
    screenshot: "/projects/real-velvet-vogue.jpg",
    deliverables: [
      {
        src: "/projects/deliverable-velvet-admin.jpg",
        title: {
          en: "Velvet Vogue — Real Dark-Mode Admin Dashboard",
          ta: "Velvet Vogue — உண்மையான நிர்வாகப் பலகம் (Admin Panel)",
        },
        caption: {
          en: "Live screenshot from the implemented PHP + MySQL Admin Panel tracking Total Revenue, Orders, Products, Users, and Recent Order statuses.",
          ta: "PHP + MySQL நிர்வாகப் பலகத்தின் நேரடித் திரைக்காட்சி — மொத்த வருவாய், ஆர்டர்கள், தயாரிப்புகள் மற்றும் பயனர் புள்ளிவிவரங்கள்.",
        },
      },
    ],
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Developed for Pearson HND Unit 13 (Web Design & Development), Velvet for Vogue is a database-driven apparel storefront and administrative backend implemented in PHP and MySQL with thorough functional and security test verification.",
        ta: "Pearson HND Unit 13 (WDD) பாடத்திற்காக PHP & MySQL கொண்டு உருவாக்கப்பட்ட ஆடை மின்-வணிக இணையதளம் மற்றும் நிர்வாகப் பலகம்.",
      },
      problem: {
        en: "Retail apparel brands need unified inventory, category, customer cart, and order-status management with strict protection preventing customers from accessing admin endpoints.",
        ta: "ஆடை வணிகத் தளங்களுக்கு இருப்பு, வகைகள், ஆர்டர்கள் மற்றும் பாதுகாப்பான நிர்வாக அணுகல் கட்டுப்பாடு அவசியம்.",
      },
      objectives: [
        {
          en: "Build a full PHP + MySQL e-commerce storefront and dark luxury admin panel.",
          ta: "PHP + MySQL மின்-வணிகத் தளம் மற்றும் நிர்வாகப் பலகத்தை உருவாக்குதல்.",
        },
        {
          en: "Verify authentication guards, input validation, active-cart deletion protection, and order workflows across 64 QA test scenarios.",
          ta: "அணுகல் பாதுகாப்பு, உள்ளீட்டுச் சரிபார்ப்பு மற்றும் ஆர்டர் செயல்முறைகளை 64 சோதனை நிகழ்வுகளில் உறுதிசெய்தல்.",
        },
      ],
      features: [
        {
          en: "Dark-Luxury Admin Dashboard displaying live Revenue, Total Orders, Product counts, Users, and Recent Orders table.",
          ta: "வருவாய், ஆர்டர்கள், தயாரிப்புகள் மற்றும் பயனர் விவரங்களைக் காட்டும் இருண்ட நிர்வாகப் பலகம்.",
        },
        {
          en: "Role-Based Access Guards blocking non-admin logins and direct admin URL access redirects.",
          ta: "நிர்வாகி அல்லாத பயனர்களின் அணுகலைத் தடுக்கும் பாதுகாப்பு வழிமாற்றல்கள்.",
        },
        {
          en: "Relational MySQL Schema (`velvet_vogue_db_2.sql`) with safe referential protection against deleting active categories or carted items.",
          ta: "தரவு ஒருமைப்பாட்டைப் பாதுகாக்கும் MySQL தரவுத்தள வடிவமைப்பு.",
        },
      ],
      techStack: [
        { layer: "Full-Stack Web", items: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Bootstrap"] },
        { layer: "Engineering & QA", items: ["ERD Modeling", "Wireframing", "64 Functional & Security Test Cases"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Database & Wireframe Planning", ta: "தரவுத்தளம் & Wireframe திட்டமிடல்" },
          summary: {
            en: "Modeled relational MySQL tables, ER diagrams, wireframes, and Gantt build schedules.",
            ta: "MySQL அட்டவணைகள், ER வரைபடம் மற்றும் Wireframes வடிவமைத்தேன்.",
          },
        },
        {
          phase: { en: "PHP Implementation & 64-Case QA Audit", ta: "PHP உருவாக்கம் & 64-சோதனை தணிக்கை" },
          summary: {
            en: "Implemented customer storefront and admin CRUD dashboards, capturing 64 pass/fail verification screenshots across edge cases.",
            ta: "வாடிக்கையாளர் & நிர்வாகப் பகுதிகளை உருவாக்கி 64 சோதனை நிகழ்வுகளில் சரிபார்த்தேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Preventing orphaned order records or broken carts when administrators attempt to delete products or populated categories.",
          ta: "தயாரிப்புகள் அல்லது வகைகளை நீக்கும்போது வாடிக்கையாளர் ஆர்டர் தரவுகள் சிதைவதைத் தடுப்பது.",
        },
      ],
      solutions: [
        {
          en: "Added referential checks and clear error feedback before destructive delete operations, verified in dedicated QA test cases.",
          ta: "நீக்கத்திற்கு முன் தொடர்புடைய பதிவுகளைச் சரிபார்க்கும் கட்டுப்பாடுகளைச் சேர்த்து QA சோதனைகளில் உறுதிசெய்தேன்.",
        },
      ],
    },
  },
  {
    slug: "foodhub-delivery-management",
    title: "FoodHub Delivery Management System",
    tagline: {
      en: "C# WinForms & Microsoft SQL Server Relational Delivery Management System",
      ta: "C# WinForms & Microsoft SQL Server உணவு விநியோக மேலாண்மை அமைப்பு",
    },
    description: {
      en: "An end-to-end Pearson HND Database Design & Development system built with C# WinForms and Microsoft SQL Server (`my food hub.sql`, `SECURITY.sql`) — complete with normalized ERD, Level 0/1 DFDs, Class & Use Case diagrams, wireframes, test cases, and user manual.",
      ta: "C# WinForms மற்றும் Microsoft SQL Server கொண்டு உருவாக்கப்பட்ட முழுமையான உணவு விநியோக மேலாண்மை அமைப்பு — ERD, DFD, Use Case வரைபடங்கள், தரவுத்தளப் பாதுகாப்பு மற்றும் பயனர் கையேட்டுடன்.",
    },
    category: "Academic Projects",
    technologies: ["C#", "Microsoft SQL Server", "SQL", "ERD / DFD", "Database Security"],
    platformBadges: ["C# WinForms", "MS SQL Server", "Unit 04 DDD"],
    screenshot: "/projects/real-foodhub.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Built for Pearson HND Unit 04 (Database Design & Development), FoodHub models end-to-end restaurant ordering, kitchen dispatch, rider assignment, and customer tracking using C# WinForms backed by Microsoft SQL Server (`my food hub.sql`, `SECURITY.sql`).",
        ta: "Pearson HND Unit 04 பாடத்திற்காக C# WinForms மற்றும் Microsoft SQL Server கொண்டு உருவாக்கப்பட்ட முழுமையான உணவு விநியோக மேலாண்மை அமைப்பு.",
      },
      problem: {
        en: "Manual phone-and-spreadsheet delivery tracking causes misplaced customer orders, duplicate kitchen tickets, and weak access control over financial order logs.",
        ta: "கையேடு மற்றும் விரிதாள் வழியான உணவு விநியோகப் பதிவுகள் ஆர்டர் தவறுகளையும் தரவுப் பாதுகாப்புச் சிக்கல்களையும் ஏற்படுத்துகின்றன.",
      },
      objectives: [
        { en: "Design a 3NF normalized SQL Server schema with ERD, Level 0/1 DFDs, and role-based SQL security rules.", ta: "3NF தரவுத்தள அமைப்பு, ERD/DFD மற்றும் SQL பாதுகாப்பு விதிகளை வடிவமைத்தல்." },
        { en: "Deliver a validated C# WinForms operator interface with complete test cases and user manual.", ta: "சரிபார்க்கப்பட்ட C# WinForms இடைமுகம், சோதனை நிகழ்வுகள் மற்றும் பயனர் கையேட்டை வழங்குதல்." },
      ],
      features: [
        { en: "Normalized Microsoft SQL Server schema (`my food hub.sql`) + SQL login/role security script (`SECURITY.sql`).", ta: "Microsoft SQL Server அட்டவணைகள் மற்றும் பங்கு-அடிப்படையிலான பாதுகாப்பு அமைப்பு." },
        { en: "C# WinForms order intake, update, cancellation, and rider assignment workflows backed by full UML/Edraw documentation.", ta: "C# WinForms ஆர்டர் மேலாண்மை, ரத்து மற்றும் விநியோக ஒதுக்கீட்டுப் பணிப்பாய்வுகள்." },
      ],
      techStack: [
        { layer: "Application & DB", items: ["C# WinForms", "Microsoft SQL Server", "T-SQL"] },
        { layer: "Modeling & QA", items: ["ERD", "DFD Level 0/1", "Use Case", "Test Cases", "User Manual"] },
      ],
      developmentProcess: [
        { phase: { en: "Normalization & Security", ta: "தரவுத்தள வடிவமைப்பு & பாதுகாப்பு" }, summary: { en: "Normalized entities into 3NF tables and enforced database-level permissions.", ta: "3NF தரவுத்தள அமைப்பு மற்றும் அணுகல் கட்டுப்பாடுகள் அமைக்கப்பட்டன." } },
        { phase: { en: "WinForms Build & Testing", ta: "WinForms உருவாக்கம் & சோதனை" }, summary: { en: "Implemented CRUD forms connected to SQL Server and documented black-box test proofs.", ta: "SQL Server இணைக்கப்பட்ட CRUD படிவங்கள் உருவாக்கப்பட்டுச் சோதிக்கப்பட்டன." } },
      ],
      challenges: [
        { en: "Keeping multi-table order status updates atomic during cancellations and delivery reassignments.", ta: "ஆர்டர் ரத்து மற்றும் விநியோக மாற்றங்களின்போது பல அட்டவணைத் தரவுகளை முரண்பாடின்றிப் பராமரிப்பது." },
      ],
      solutions: [
        { en: "Enforced foreign-key constraints and transactional SQL update workflows validated through explicit cancellation test cases.", ta: "Foreign-Key கட்டுப்பாடுகள் மற்றும் பரிவர்த்தனை SQL புதுப்பிப்புகளைச் செயல்படுத்தினேன்." },
      ],
    },
  },
  {
    slug: "kick-judo-management-system",
    title: "KICK Judo Management System",
    tagline: {
      en: "C# Desktop Athlete & Training Fee Calculation System (`KickBJ` + SQL)",
      ta: "C# ஜூடோ பயிற்சி மைய & கட்டணக் கணக்கீட்டு அமைப்பு (`KickBJ` + SQL)",
    },
    description: {
      en: "A C# desktop application (`KickBJ`) backed by SQL built for Pearson HND Unit 01 (Programming) — managing judo athlete profiles, weight/competition categories, training plans, and automated monthly fee calculations with complete UML Activity, ER, Flowchart, and Use Case modeling.",
      ta: "Pearson HND Unit 01 பாடத்திற்காக C# மற்றும் SQL கொண்டு உருவாக்கப்பட்ட ஜூடோ பயிற்சி மைய அமைப்பு — வீரர் பதிவுகள், போட்டிப் பிரிவுகள் மற்றும் தானியங்கி கட்டணக் கணக்கீடுகளுடன்.",
    },
    category: "Academic Projects",
    technologies: ["C#", "SQL", "OOP", "UML Modeling", "Validation"],
    platformBadges: ["C# Desktop", "SQL Backed", "Unit 01 Programming"],
    screenshot: "/projects/real-kick-judo.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Built for Pearson HND Unit 01 (Programming), `KickBJ` automates athlete registration, training tier selection (Beginner, Intermediate, Elite), weight-class validation, private coaching hours, and itemized monthly billing in C# with SQL persistence.",
        ta: "Pearson HND Unit 01 பாடத்திற்காக உருவாக்கப்பட்ட `KickBJ` மென்பொருள், ஜூடோ வீரர்களின் பதிவு, எடைப் பிரிவு சரிபார்ப்பு மற்றும் மாதாந்திர கட்டணக் கணக்கீட்டைத் தானியங்குபடுத்துகிறது.",
      },
      problem: {
        en: "Manual fee calculation across training tiers, competition eligibility rules, and private coaching caps led to frequent billing errors.",
        ta: "பயிற்சி நிலைகள், போட்டித் தகுதிகள் மற்றும் தனிப்பட்ட பயிற்சி மணிநேரங்களுக்கான கட்டணங்களைக் கையால் கணக்கிடுவது பிழைகளை ஏற்படுத்தியது.",
      },
      objectives: [
        { en: "Automate weight-division matching and multi-rule monthly fee calculations with strict input validation.", ta: "எடைப் பிரிவு பொருத்தம் மற்றும் பல-விதி மாதாந்திர கட்டணக் கணக்கீட்டைத் தானியங்குபடுத்துதல்." },
        { en: "Document complete system logic via UML Activity, ER, Use Case, and Flowchart diagrams.", ta: "UML Activity, ER, Use Case மற்றும் Flowchart வரைபடங்களுடன் அமைப்பை ஆவணப்படுத்துதல்." },
      ],
      features: [
        { en: "Automated weight-category comparison alerting athletes if current weight exceeds target competition bracket.", ta: "தற்போதைய எடை போட்டிப் பிரிவு வரம்புடன் பொருந்துகிறதா என்பதைக் கணக்கிடும் சரிபார்ப்பு." },
        { en: "Rule-enforced training fee calculator handling weekly plans, competition entries (Intermediate/Elite only), and private coaching limits.", ta: "பயிற்சித் திட்டம், போட்டிப் பதிவு மற்றும் தனிப்பட்ட பயிற்சி வரம்புகளுக்கான தானியங்கி கட்டணக் கணக்கீடு." },
      ],
      techStack: [
        { layer: "Programming & DB", items: ["C#", "OOP", "SQL"] },
        { layer: "Design", items: ["Activity Diagram", "ER Diagram", "Use Case", "Flowchart"] },
      ],
      developmentProcess: [
        { phase: { en: "Algorithm & UML Design", ta: "வழிமுறை & UML வடிவமைப்பு" }, summary: { en: "Mapped fee rules and validation branches into Draw.io UML diagrams before coding.", ta: "கட்டண விதிகளும் சரிபார்ப்புப் பாதைகளும் UML வரைபடங்களாக வடிவமைக்கப்பட்டன." } },
        { phase: { en: "C# Build & SQL Integration", ta: "C# உருவாக்கம் & SQL இணைப்பு" }, summary: { en: "Implemented modular OOP classes with SQL persistence and boundary-value test verification.", ta: "OOP வகுப்புகள், SQL சேமிப்பு மற்றும் எல்லை-மதிப்புச் சோதனைகள் செயல்படுத்தப்பட்டன." } },
      ],
      challenges: [
        { en: "Enforcing compound business rules (e.g., blocking competitions for Beginner tier and capping coaching at 5 hours/week).", ta: "பல நிபந்தனை வணிக விதிகளைத் துல்லியமாகச் சரிபார்த்துப் பிழை இன்றி கணக்கிடுவது." },
      ],
      solutions: [
        { en: "Encapsulated validation rules inside dedicated C# domain methods with clear operator feedback prompts.", ta: "சரிபார்ப்பு விதிகளைத் தனித்தனி C# முறைகளில் அமைத்துத் தெளிவான பிழைச் செய்திகளை வழங்கினேன்." },
      ],
    },
  },
  {
    slug: "daraz-sri-lanka-research",
    title: "AI-Driven Cybersecurity for Daraz Sri Lanka",
    tagline: {
      en: "Computing Project Research on AI Threat Detection in Sri Lankan E-Commerce (PACP)",
      ta: "Daraz இலங்கையில் AI-சார்ந்த இணையப் பாதுகாப்பு ஆராய்ச்சித் திட்டம் (PACP)",
    },
    description: {
      en: "A structured Pearson HND Unit 06 (Planning a Computing Project) research study examining AI-driven cybersecurity frameworks, fraud/anomaly detection, and digital commerce resilience tailored to the Daraz Sri Lanka e-commerce ecosystem.",
      ta: "Pearson HND Unit 06 (PACP) பாடத்திற்காக Daraz இலங்கை மின்-வணிகச் சூழலில் AI அடிப்படையிலான இணையப் பாதுகாப்பு மற்றும் மோசடித் தடுப்பு முறைகளை ஆய்வு செய்த திட்டம்.",
    },
    category: "Data & Analytics",
    technologies: ["AI Cybersecurity", "Research Methodology", "E-Commerce", "Project Planning"],
    platformBadges: ["Unit 06 PACP", "AI Security Research"],
    screenshot: "/projects/real-daraz-research.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Completed for Pearson HND Unit 06 (Planning a Computing Project), this study evaluates how machine-learning anomaly detection, behavioral fraud scoring, and automated incident response can strengthen e-commerce cybersecurity for Daraz Sri Lanka.",
        ta: "Pearson HND Unit 06 பாடத்திற்காக மேற்கொள்ளப்பட்ட இந்த ஆய்வு, Daraz இலங்கை மின்-வணிகத் தளத்தில் AI அடிப்படையிலான மோசடித் தடுப்பு மற்றும் இணையப் பாதுகாப்பு முறைகளைப் பகுப்பாய்வு செய்கிறது.",
      },
      problem: {
        en: "High-volume regional e-commerce platforms face credential stuffing, payment fraud, fake listings, and automated scraping attacks that static rule-based firewalls fail to catch early.",
        ta: "பெரிய மின்-வணிகத் தளங்கள் கணக்குத் திருட்டு, கட்டண மோசடி மற்றும் தானியங்கித் தாக்குதல்களை எதிர்கொள்கின்றன.",
      },
      objectives: [
        { en: "Investigate AI/ML threat-detection architectures applicable to Sri Lankan e-commerce transactions.", ta: "இலங்கை மின்-வணிகப் பரிவர்த்தனைகளுக்குப் பொருந்தும் AI/ML அச்சுறுத்தல் கண்டறிதல் முறைகளை ஆய்வு செய்தல்." },
        { en: "Produce a structured computing project plan with milestones, risk registers, primary/secondary research, and presentation defense.", ta: "திட்ட அட்டவணை, இடர் பகுப்பாய்வு மற்றும் ஆராய்ச்சி விளக்கக்காட்சியைத் தொகுத்தல்." },
      ],
      features: [
        { en: "AI Threat Defense Architecture covering behavioral anomaly scoring, phishing mitigation, and payment fraud detection.", ta: "நடத்தை முரண்பாடு கண்டறிதல், phishing தடுப்பு மற்றும் கட்டண மோசடித் தடுப்புக் கட்டமைப்பு." },
        { en: "Complete Project Management Artifacts: Work Breakdown Structure, Gantt schedule, risk mitigation plan, and executive slide deck.", ta: "திட்ட மேலாண்மை அட்டவணைகள், இடர் தணிப்புத் திட்டம் மற்றும் விளக்கக்காட்சி." },
      ],
      techStack: [
        { layer: "Domain & Methods", items: ["AI Cybersecurity", "Anomaly Detection Study", "Project Management", "Qualitative & Quantitative Research"] },
      ],
      developmentProcess: [
        { phase: { en: "Scope & Literature Analysis", ta: "எல்லை & ஆய்விலக்கியப் பகுப்பாய்வு" }, summary: { en: "Reviewed regional e-commerce threat patterns and ML-based security benchmarks.", ta: "மின்-வணிக அச்சுறுத்தல்கள் மற்றும் ML பாதுகாப்பு ஆய்வுகளைப் பகுப்பாய்வு செய்தேன்." } },
        { phase: { en: "Feasibility & Presentation", ta: "சாத்தியக்கூறு & விளக்கக்காட்சி" }, summary: { en: "Evaluated technical, operational, and ethical feasibility and delivered the formal PACP presentation.", ta: "தொழில்நுட்ப மற்றும் நெறிமுறைச் சாத்தியக்கூறுகளை மதிப்பிட்டு PACP விளக்கக்காட்சியை வழங்கினேன்." } },
      ],
      challenges: [
        { en: "Balancing strict automated fraud blocking against false positives that hurt legitimate Sri Lankan buyers.", ta: "மோசடித் தடுப்பு அமைப்பு உண்மையான வாடிக்கையாளர்களைத் தவறாகத் தடுக்காமல் சமநிலைப்படுத்துவது." },
      ],
      solutions: [
        { en: "Recommended risk-tiered step-up authentication (OTP/MFA) rather than hard automatic blocks for medium-risk anomaly scores.", ta: "நடுத்தர அபாய நிகழ்வுகளில் நேரடித் தடையின்றி OTP/MFA கூடுதல் சரிபார்ப்பைப் பரிந்துரைத்தேன்." },
      ],
    },
  },
  {
    slug: "enomy-finance",
    title: "Enomy Finance",
    tagline: {
      en: "Academic Financial Advisory & Calculation Platform (SDLC)",
      ta: "நிதிச் சேவை & கணக்கீட்டு வலை அமைப்பு (SDLC)",
    },
    description: {
      en: "An academic Software Development Life Cycle (SDLC) project addressing currency conversion, investment planning scenarios, Figma interface design, ERD/DFD/EFSM/FSM modeling, and secure financial record architecture.",
      ta: "நாணய மாற்றுதல், முதலீட்டுத் திட்டக் கணக்கீடுகள், Figma வடிவமைப்பு மற்றும் ERD/DFD/FSM மாதிரிகளுடன் உருவாக்கப்பட்ட SDLC கல்வித் திட்டம்.",
    },
    category: "Academic Projects",
    technologies: ["SDLC", "Figma", "Database Modeling", "FSM / EFSM", "SQL"],
    platformBadges: ["Unit 09 SDLC", "Figma + FSM"],
    screenshot: "/projects/real-enomy-finance.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Engineered for Pearson HND Unit 09 (Software Development Life Cycle), Enomy Finance applies structured SDLC methodology to modernize a legacy financial advisory workflow covering multi-currency exchange and savings/investment projections.",
        ta: "Pearson HND Unit 09 (SDLC) பாடத்திற்காக உருவாக்கப்பட்ட Enomy Finance திட்டம், நாணய மாற்றம் மற்றும் முதலீட்டு ஆலோசனைச் சேவைகளை நவீன மென்பொருள் கட்டமைப்பாக வடிவமைக்கிறது.",
      },
      problem: {
        en: "Legacy single-machine financial tools lacked remote client access, clear audit trails, and state-verified transaction flows.",
        ta: "பழைய ஒற்றைக் கணினி நிதி மென்பொருட்களில் பாதுகாப்பான இணைய அணுகலும் தெளிவான பரிவர்த்தனை வரலாறும் இல்லை.",
      },
      objectives: [
        { en: "Evaluate Agile vs Waterfall/Spiral SDLC lifecycles and produce a full feasibility report & Gantt plan.", ta: "Agile & Waterfall SDLC மாதிரிகளை ஒப்பிட்டு சாத்தியக்கூறு அறிக்கையைத் தயாரித்தல்." },
        { en: "Specify exact system state transitions using FSM & EFSM diagrams alongside Figma UI prototypes and ERD/DFD models.", ta: "FSM/EFSM நிலை வரைபடங்கள், Figma மாதிரிகள் மற்றும் ERD/DFD ஆவணங்களை வடிவமைத்தல்." },
      ],
      features: [
        { en: "Formal Behavioral Modeling: Finite State Machine (FSM), Extended FSM (EFSM), ERD, DFD, and Flowcharts.", ta: "FSM, EFSM, ERD, DFD மற்றும் செயல்முறை வரைபடங்கள்." },
        { en: "High-Fidelity Figma Wireframes, UI screens, test-case matrix, and end-user documentation.", ta: "Figma இடைமுக மாதிரிகள், சோதனை அட்டவணை மற்றும் பயனர் கையேடு." },
      ],
      techStack: [
        { layer: "SDLC & Modeling", items: ["Agile/Iterative SDLC", "FSM & EFSM", "ERD / DFD", "Figma", "QA Test Cases"] },
      ],
      developmentProcess: [
        { phase: { en: "Feasibility & Requirements", ta: "சாத்தியக்கூறு & தேவைகள் ஆய்வு" }, summary: { en: "Authored technical, economic, and legal feasibility analysis with project Gantt scheduling.", ta: "தொழில்நுட்ப, பொருளாதார மற்றும் சட்ட சாத்தியக்கூறு ஆய்வுகளைத் தொகுத்தேன்." } },
        { phase: { en: "Formal Modeling & Prototyping", ta: "முறைசார் மாதிரி & Figma வடிவமைப்பு" }, summary: { en: "Modeled currency/investment transitions in FSM/EFSM and created interactive Figma wireframes.", ta: "பரிவர்த்தனை நிலைகளை FSM/EFSM மற்றும் Figma மாதிரிகளாக வடிவமைத்தேன்." } },
      ],
      challenges: [
        { en: "Eliminating ambiguous state transitions across currency conversion quotes, fee tiers, and investment projections.", ta: "நாணய மாற்றம் மற்றும் முதலீட்டுக் கணக்கீடுகளில் நிலை மாற்றத் தெளிவின்மையை நீக்குவது." },
      ],
      solutions: [
        { en: "Defined deterministic Extended Finite State Machine (EFSM) guards covering every valid and invalid user action.", ta: "அனைத்துச் சரியான மற்றும் தவறான பயனர் செயல்களையும் உள்ளடக்கிய EFSM விதிகளை வரையறுத்தேன்." },
      ],
    },
  },
  {
    slug: "fresh-grocers",
    title: "Fresh Grocers",
    tagline: {
      en: "Academic Grocery Retail & System Analysis Architecture (SAD)",
      ta: "மளிகை வணிகம் & அமைப்புப் பகுப்பாய்வு கட்டமைப்பு (SAD)",
    },
    description: {
      en: "An academic System Analysis & Design (Unit 35) software architecture modeling multi-role grocery retail operations (Customer, Agent, CSR, Admin dashboards), ERD/DFD/Use Case specifications, wireframes, and Gantt planning.",
      ta: "வாடிக்கையாளர், முகவர், CSR மற்றும் நிர்வாகப் பலகங்களை உள்ளடக்கிய System Analysis & Design (Unit 35) மளிகை வணிக அமைப்பு வடிவமைப்பு.",
    },
    category: "Academic Projects",
    technologies: ["System Analysis", "ERD / DFD", "Wireframing", "Use Case", "UI Design"],
    platformBadges: ["Unit 35 SAD", "Multi-Role Dashboards"],
    screenshot: "/projects/real-fresh-grocers.jpg",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Built for Pearson HND Unit 35 (System Analysis & Design), Fresh Grocers delivers a full multi-stakeholder retail blueprint spanning 10+ designed screens across Customer, Delivery Agent, Customer Service Representative (CSR), and Administrator roles.",
        ta: "Pearson HND Unit 35 (SAD) பாடத்திற்காக உருவாக்கப்பட்ட Fresh Grocers, வாடிக்கையாளர், விநியோக முகவர், CSR மற்றும் நிர்வாகி ஆகிய 4 பங்குகளுக்கான முழு அமைப்பு வடிவமைப்பாகும்.",
      },
      problem: {
        en: "Regional grocery chains expanding online struggle to coordinate real-time inventory, agent dispatch, and customer service inquiries across disconnected staff workflows.",
        ta: "இணைய வழி மளிகை வணிகத்தில் இருப்பு, முகவர் விநியோகம் மற்றும் வாடிக்கையாளர் சேவையை ஒருங்கிணைப்பது சவாலாக உள்ளது.",
      },
      objectives: [
        { en: "Model end-to-end stakeholder workflows across 4 distinct operational roles (Customer, Agent, CSR, Admin).", ta: "வாடிக்கையாளர், முகவர், CSR மற்றும் நிர்வாகி ஆகிய 4 பங்குகளின் பணிப்பாய்வுகளை வடிவமைத்தல்." },
        { en: "Deliver complete system specifications: Use Case diagrams, ERD, DFDs, Flowcharts, and 10 role-specific UI wireframes.", ta: "Use Case, ERD, DFD, Flowchart மற்றும் 10 பங்கு-சார்ந்த UI wireframes உருவாக்குதல்." },
      ],
      features: [
        { en: "Multi-Role Interface Blueprints: Home, Shop, Cart, Agent Selector, Customer Dashboard, Agent Dashboard, CSR Dashboard, and Admin Dashboard.", ta: "முகப்பு, கடை, கூடை, முகவர் தேர்வு மற்றும் 4 பங்கு-சார்ந்த கட்டுப்பாட்டுப் பலகங்கள்." },
        { en: "Complete Systems Analysis Suite: Use Cases, normalized ERD, multi-level DFDs, and Gantt delivery schedule.", ta: "Use Case, ERD, DFD மற்றும் Gantt திட்ட அட்டவணை ஆவணங்கள்." },
      ],
      techStack: [
        { layer: "Systems Engineering", items: ["System Analysis & Design", "ERD", "DFD", "Use Case", "Wireframing"] },
      ],
      developmentProcess: [
        { phase: { en: "Stakeholder & Data Modeling", ta: "பயனர் & தரவு மாதிரியாக்கம்" }, summary: { en: "Captured functional/non-functional requirements for all 4 roles and modeled data flows in ERD/DFDs.", ta: "4 பங்குகளுக்கான தேவைகளையும் தரவுப் பாய்வையும் ERD/DFD வரைபடங்களாக உருவாக்கினேன்." } },
        { phase: { en: "Multi-Role Wireframing", ta: "பல-பங்கு Wireframe வடிவமைப்பு" }, summary: { en: "Designed 10 dedicated screens covering shopping, agent dispatch selection, support resolution, and admin oversight.", ta: "வாங்குதல், முகவர் தேர்வு, ஆதரவு மற்றும் நிர்வாகத்திற்கான 10 திரைகளை வடிவமைத்தேன்." } },
      ],
      challenges: [
        { en: "Coordinating clear handoffs between customer checkout, CSR issue resolution, and delivery agent assignment without role overlap.", ta: "வாடிக்கையாளர் ஆர்டர், CSR சேவை மற்றும் முகவர் விநியோகத்திற்கு இடையே தெளிவான பொறுப்புப் பிரிவை உறுதிசெய்வது." },
      ],
      solutions: [
        { en: "Defined role-isolated dashboards and explicit Use Case boundaries verified against Level-1 DFD data stores.", ta: "ஒவ்வொரு பங்கிற்கும் தனித்தனிப் பலகங்களையும் தெளிவான DFD தரவு எல்லைகளையும் வரையறுத்தேன்." },
      ],
    },
  },
];

export function getManualProjectBySlug(slug: string): Project | undefined {
  return MANUAL_PROJECTS.find((p) => p.slug === slug);
}
