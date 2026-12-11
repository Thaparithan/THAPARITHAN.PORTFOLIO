import type { Project, ProjectCategory } from "@/types/portfolio";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "Android Applications",
  "Web Applications",
  "AI & Software Tools",
  "Academic Projects",
  "Data & Analytics",
];

export const MANUAL_PROJECTS: Project[] = [
  {
    slug: "z-editz",
    title: "Z-editz",
    tagline: {
      en: "Offline-First AI Non-Linear Video Editor",
      ta: "இணையமில்லா (Offline-First) AI காணொளித் தொகுப்பி",
    },
    description: {
      en: "An offline-first non-linear video editing application built with TypeScript and Gemini AI integration, combining multi-track timeline workflows, real-time compositing, audio mixing, and video export directly in a modern software environment.",
      ta: "TypeScript மற்றும் Gemini AI ஒருங்கிணைப்புடன் உருவாக்கப்பட்ட இணையமில்லா காணொளித் தொகுப்பி — பல-தட காலவரிசை, நேரடி தொகுப்பு, ஒலி கலவை மற்றும் காணொளி ஏற்றுமதி திறன்களைக் கொண்டது.",
    },
    category: "AI & Software Tools",
    technologies: [
      "TypeScript",
      "Gemini AI",
      "Multi-Track Timeline",
      "Real-Time Compositing",
      "Audio Mixing",
      "Video Export",
    ],
    screenshot: "/projects/z-editz.png",
    githubUrl: "https://github.com/Thaparithan/Z-editz",
    repoName: "Z-editz",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Z-editz is the flagship Z-Series creative engineering project under ZYNOR CREATION — exploring how modern browser and TypeScript tooling can deliver a responsive, offline-first non-linear video editor enhanced with Gemini AI assistance.",
        ta: "Z-editz என்பது ZYNOR CREATION இன் கீழ் உருவாக்கப்பட்ட முதன்மை Z-Series திட்டமாகும் — நவீன TypeScript கட்டமைப்பு மற்றும் Gemini AI உதவியுடன் இணையமில்லா காணொளித் தொகுப்பை ஆராயும் மென்பொருள்.",
      },
      problem: {
        en: "Many modern AI-enhanced video editors rely heavily on continuous cloud uploads, high subscription paywalls, or heavy desktop installations that restrict rapid offline editing workflows.",
        ta: "பல நவீன AI காணொளித் தொகுப்பிகள் தொடர்ச்சியான மேகக்கணிமைப் பதிவேற்றம் மற்றும் அதிக கட்டணங்களைச் சார்ந்துள்ளன; இதனால் இணையமில்லா நேரடித் தொகுப்பு கடினமாகிறது.",
      },
      objectives: [
        {
          en: "Architect an offline-first non-linear editing workflow with a multi-track timeline.",
          ta: "பல-தட காலவரிசையுடன் கூடிய இணையமில்லா காணொளித் தொகுப்பு அமைப்பை வடிவமைத்தல்.",
        },
        {
          en: "Implement real-time visual compositing, layered media handling, and audio mixing.",
          ta: "நேரடி காட்சித் தொகுப்பு மற்றும் ஒலி கலவை வசதிகளை செயல்படுத்துதல்.",
        },
        {
          en: "Integrate Gemini AI thoughtfully to assist creative editing decisions without blocking core offline editing.",
          ta: "அடிப்படை இணையமில்லா தொகுப்பைப் பாதிக்காமல் Gemini AI உதவியை ஒருங்கிணைத்தல்.",
        },
        {
          en: "Provide clean video export pipelines directly from the editing workspace.",
          ta: "தொகுப்புச் சூழலிலிருந்து நேரடியாகக் காணொளி ஏற்றுமதி செய்யும் வழிமுறையை வழங்குதல்.",
        },
      ],
      features: [
        {
          en: "Multi-track non-linear timeline for organizing video, overlays, and audio segments.",
          ta: "காணொளி, அடுக்குகள் மற்றும் ஒலித் துண்டுகளை ஒழுங்கமைக்கும் பல-தட காலவரிசை.",
        },
        {
          en: "Real-time compositing canvas for previewing layered edits interactively.",
          ta: "அடுக்குத் தொகுப்புகளை உடனுக்குடன் பார்வையிடும் நேரடித் தொகுப்புத் திரை.",
        },
        {
          en: "Integrated audio mixing controls across timeline tracks.",
          ta: "காலவரிசைத் தடங்களில் ஒருங்கிணைந்த ஒலி கலவைக் கட்டுப்பாடுகள்.",
        },
        {
          en: "Gemini AI integration for intelligent editing workflow assistance.",
          ta: "தொகுப்புப் பணிப்பாய்வில் உதவும் Gemini AI ஒருங்கிணைப்பு.",
        },
        {
          en: "Offline-first core architecture paired with structured video export.",
          ta: "இணையமில்லா முதன்மை கட்டமைப்பு மற்றும் காணொளி ஏற்றுமதி வசதி.",
        },
      ],
      techStack: [
        { layer: "Core Language", items: ["TypeScript"] },
        { layer: "AI Capabilities", items: ["Gemini AI Integration"] },
        {
          layer: "Media Engine",
          items: ["Multi-Track Timeline", "Real-Time Compositing", "Audio Mixing", "Video Export"],
        },
      ],
      developmentProcess: [
        {
          phase: { en: "Architecture & State Modeling", ta: "கட்டமைப்பு & நிலை வடிவமைப்பு" },
          summary: {
            en: "Designed deterministic timeline state structures for clips, tracks, playhead synchronization, and non-destructive edits.",
            ta: "காணொளித் துண்டுகள், தடங்கள் மற்றும் நேரக் கட்டுப்பாட்டிற்கான தெளிவான தரவு கட்டமைப்பு உருவாக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Compositing & Audio Engine", ta: "காட்சித் தொகுப்பு & ஒலி அமைப்பு" },
          summary: {
            en: "Built real-time frame compositing alongside multi-track audio mixing and synchronized playback.",
            ta: "நேரடி காட்சி இணைப்பு மற்றும் பல-தட ஒலி கலவை ஒருங்கிணைக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Gemini AI & Export Integration", ta: "Gemini AI & ஏற்றுமதி ஒருங்கிணைப்பு" },
          summary: {
            en: "Added AI workflow hooks and export handling while keeping offline editing responsive.",
            ta: "இணையமில்லா செயல்திறனைப் பேணி AI உதவி மற்றும் காணொளி ஏற்றுமதி இணைக்கப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Maintaining smooth frame-accurate previews during multi-track real-time compositing.",
          ta: "பல-தட நேரடி காட்சித் தொகுப்பின் போது சீரான இயக்கத்தைப் பராமரித்தல்.",
        },
        {
          en: "Synchronizing audio mixing tracks cleanly with visual timeline scrubbing and export.",
          ta: "ஒலித் தடங்களைக் காலவரிசை மற்றும் காணொளி ஏற்றுமதியுடன் துல்லியமாக ஒத்திசைத்தல்.",
        },
      ],
      solutions: [
        {
          en: "Structured modular timeline and rendering state updates in strict TypeScript to isolate UI interactions from heavy media operations.",
          ta: "கடுமையான TypeScript கட்டமைப்பில் இடைமுக இயக்கத்தையும் ஊடகச் செயலாக்கத்தையும் பிரித்து செயல்திறனை மேம்படுத்தினேன்.",
        },
        {
          en: "Designed decoupled offline editing workflows so AI capabilities enhance productivity without introducing cloud-only dependencies.",
          ta: "AI வசதிகள் இணையமில்லா அடிப்படைத் தொகுப்பைத் தடுக்காதவாறு தனித்தனியாக ஒருங்கிணைக்கப்பட்டது.",
        },
      ],
    },
  },
  {
    slug: "z-scan-pdf-maker",
    title: "Z Scan: PDF Maker",
    tagline: {
      en: "Offline Android Document Scanner & Multi-Page PDF Creator",
      ta: "இணையமில்லா Android ஆவண ஸ்கேனர் & பல-பக்க PDF உருவாக்கி",
    },
    description: {
      en: "An offline-first native Android application built with Kotlin, Jetpack Compose, and CameraX for scanning physical documents and assembling clean multi-page PDF files directly on device.",
      ta: "Kotlin, Jetpack Compose மற்றும் CameraX கொண்டு உருவாக்கப்பட்ட இணையமில்லா Android ஆவண ஸ்கேனர் மற்றும் பல-பக்க PDF உருவாக்கச் செயலி.",
    },
    category: "Android Applications",
    technologies: ["Kotlin", "Jetpack Compose", "CameraX", "Android", "PDF Generation"],
    screenshot: "/projects/z-scan.png",
    githubUrl: "https://github.com/Thaparithan/z-scan-pdf-maker",
    repoName: "z-scan-pdf-maker",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Z Scan: PDF Maker delivers a clean, privacy-respecting offline Android document scanning workflow powered by Kotlin, Jetpack Compose, and CameraX.",
        ta: "Z Scan: PDF Maker என்பது Kotlin, Jetpack Compose மற்றும் CameraX மூலம் உருவாக்கப்பட்ட பாதுகாப்பான இணையமில்லா Android ஆவண ஸ்கேனிங் செயலியாகும்.",
      },
      problem: {
        en: "Students and everyday mobile users often rely on ad-heavy or cloud-dependent scanner apps that watermark pages or require internet access just to compile multi-page PDF documents.",
        ta: "மாணவர்களும் பயனர்களும் பல-பக்க PDF உருவாக்க இணையத்தையும் விளம்பரங்களையும் சார்ந்த செயலிகளைப் பயன்படுத்த வேண்டிய நிலை உள்ளது.",
      },
      objectives: [
        {
          en: "Enable reliable on-device document capture using Android CameraX.",
          ta: "Android CameraX மூலம் நம்பகமான ஆவணப் படப்பிடிப்பை வழங்குதல்.",
        },
        {
          en: "Provide a modern, responsive Jetpack Compose interface for organizing multi-page scans.",
          ta: "பல-பக்க ஆவணங்களை ஒழுங்கமைக்க நவீன Jetpack Compose இடைமுகத்தை உருவாக்குதல்.",
        },
        {
          en: "Compile multi-page PDF documents completely offline with zero external server requirement.",
          ta: "இணைய இணைப்பின்றி முழுமையாகச் சாதனத்திலேயே பல-பக்க PDF உருவாக்குதல்.",
        },
      ],
      features: [
        {
          en: "Native CameraX document capture pipeline optimized for Android hardware.",
          ta: "Android சாதனங்களுக்கு ஏற்ற CameraX ஆவணப் படப்பிடிப்பு அமைப்பு.",
        },
        {
          en: "Multi-page document staging and PDF assembly completely offline.",
          ta: "இணையமின்றி பல-பக்க ஆவணங்களைத் தொகுத்து PDF உருவாக்கும் வசதி.",
        },
        {
          en: "Clean Jetpack Compose declarative UI designed for fast single-hand usage.",
          ta: "வேகமான பயன்பாட்டிற்கான நேர்த்தியான Jetpack Compose இடைமுகம்.",
        },
      ],
      techStack: [
        { layer: "Language", items: ["Kotlin"] },
        { layer: "UI Framework", items: ["Jetpack Compose"] },
        { layer: "Camera & Media", items: ["CameraX", "Android PDF APIs"] },
      ],
      developmentProcess: [
        {
          phase: { en: "CameraX Integration", ta: "CameraX ஒருங்கிணைப்பு" },
          summary: {
            en: "Configured lifecycle-aware camera previews and image capture for consistent Android compatibility.",
            ta: "பல்வேறு Android சாதனங்களில் சீராக இயங்கும் CameraX படப்பிடிப்பு அமைக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Multi-Page Workflow & PDF Export", ta: "பல-பக்க பணிப்பாய்வு & PDF ஏற்றுமதி" },
          summary: {
            en: "Implemented page sequencing and local PDF generation directly on-device.",
            ta: "பக்க வரிசைப்படுத்தல் மற்றும் உள்ளூர் PDF உருவாக்கம் செயல்படுத்தப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Handling camera lifecycle permissions and high-resolution bitmap memory safely on mobile hardware.",
          ta: "மொபைல் சாதனங்களில் கேமரா அனுமதிகள் மற்றும் அதிகத் தெளிவு பட நினைவகத்தைப் பாதுகாப்பாகக் கையாளுதல்.",
        },
      ],
      solutions: [
        {
          en: "Used Jetpack CameraX lifecycle bindings alongside careful bitmap scaling during PDF page rendering.",
          ta: "CameraX சுழற்சி கட்டுப்பாடு மற்றும் உகந்த பட அளவு மாற்றத்தின் மூலம் நினைவகச் சிக்கல்களைத் தவிர்த்தேன்.",
        },
      ],
    },
  },
  {
    slug: "zview-android",
    title: "ZView",
    tagline: {
      en: "Android Document Scanner & PDF Workflow App with Companion Feedback Portal",
      ta: "Android ஆவண ஸ்கேனர் & PDF பணிப்பாய்வு செயலி + பின்னூட்ட வலைத் தளம்",
    },
    description: {
      en: "An Android document scanning and PDF workflow application paired with a companion feedback portal to streamline document digitization and iterative user feedback collection.",
      ta: "ஆவண ஸ்கேனிங் மற்றும் PDF பணிப்பாய்வை எளிதாக்கும் Android செயலி — பயனர் கருத்துகளைப் பெறுவதற்கான இணை பின்னூட்டத் தளத்துடன் வடிவமைக்கப்பட்டது.",
    },
    category: "Android Applications",
    technologies: ["Kotlin", "Android", "Document Scanning", "PDF Workflow", "Companion Portal"],
    screenshot: "/projects/zview.png",
    githubUrl: "https://github.com/Thaparithan/ZView-android",
    repoName: "ZView-android",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "ZView expands document scanning into an end-to-end Android PDF workflow accompanied by a companion feedback portal for collecting real-world usability improvements.",
        ta: "ZView என்பது Android ஆவண ஸ்கேனிங் மற்றும் PDF பணிப்பாய்வை இணை பின்னூட்டத் தளத்துடன் இணைக்கும் பயன்பாடாகும்.",
      },
      problem: {
        en: "Independent mobile tools often lack a structured feedback channel alongside their core document utility, slowing down iterative UX refinements.",
        ta: "சுயாதீன மொபைல் செயலிகளில் பயனர் கருத்துகளை முறையாகப் பெறும் வழிமுறை இல்லாததால் மேம்பாடு தாமதமாகிறது.",
      },
      objectives: [
        {
          en: "Deliver an intuitive Android document capture and PDF handling flow.",
          ta: "எளிமையான Android ஆவண ஸ்கேனிங் மற்றும் PDF பணிப்பாய்வை உருவாக்குதல்.",
        },
        {
          en: "Connect the mobile experience with a companion feedback portal for iterative development.",
          ta: "தொடர் மேம்பாட்டிற்காக இணை பின்னூட்டத் தளத்தை ஒருங்கிணைத்தல்.",
        },
      ],
      features: [
        {
          en: "Streamlined Android document capture and PDF workflow management.",
          ta: "எளிமைப்படுத்தப்பட்ட Android ஆவண ஸ்கேனிங் மற்றும் PDF மேலாண்மை.",
        },
        {
          en: "Companion feedback portal supporting user issue reporting and feature suggestions.",
          ta: "பயனர் கருத்துகள் மற்றும் பரிந்துரைகளுக்கான இணை பின்னூட்டத் தளம்.",
        },
      ],
      techStack: [
        { layer: "Mobile", items: ["Kotlin", "Android SDK"] },
        { layer: "Workflow", items: ["Document Scanning", "PDF Pipeline", "Companion Feedback Portal"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Mobile Workflow Design", ta: "மொபைல் பணிப்பாய்வு வடிவமைப்பு" },
          summary: {
            en: "Focused on fast scan-to-PDF navigation with minimal friction.",
            ta: "விரைவான ஸ்கேன்-முதல்-PDF வழிசெலுத்தலுக்காக வடிவமைக்கப்பட்டது.",
          },
        },
        {
          phase: { en: "Feedback Loop Integration", ta: "பின்னூட்டத் தள இணைப்பு" },
          summary: {
            en: "Paired the Android build with a dedicated companion portal to support continuous improvement.",
            ta: "தொடர் மேம்பாட்டிற்காக இணை பின்னூட்டத் தளம் அமைக்கப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Keeping the core document scanner lightweight while coordinating companion web feedback touchpoints.",
          ta: "இணை வலைத் தளத்தை ஆதரிக்கும் அதே வேளையில் செயலியை இலகுவாக வைத்திருத்தல்.",
        },
      ],
      solutions: [
        {
          en: "Maintained clean separation between offline mobile PDF workflows and lightweight web feedback submission.",
          ta: "மொபைல் PDF செயல்பாடுகளையும் பின்னூட்டத் தளத்தையும் தெளிவாகப் பிரித்து கட்டமைத்தேன்.",
        },
      ],
    },
  },
  {
    slug: "z-exam",
    title: "Z-EXAM",
    tagline: {
      en: "Examination Paper Management Portal",
      ta: "தேர்வு வினாத்தாள் மேலாண்மை இணையத் தளம்",
    },
    description: {
      en: "A structured web portal designed to organize, categorize, and simplify access to examination papers for students and educators.",
      ta: "மாணவர்கள் மற்றும் ஆசிரியர்கள் தேர்வு வினாத்தாள்களை எளிதாக வகைப்படுத்தி அணுக உருவாக்கப்பட்ட வலைத் தளம்.",
    },
    category: "Web Applications",
    technologies: ["Web Development", "TypeScript / JS", "HTML5", "CSS3", "Portal Architecture"],
    screenshot: "/projects/z-exam.png",
    githubUrl: "https://github.com/Thaparithan/Z-EXAM",
    repoName: "Z-EXAM",
    featured: true,
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Z-EXAM is an examination paper management portal built to bring clean structure, quick filtering, and dependable organization to academic past-paper archives.",
        ta: "Z-EXAM என்பது கல்வித் தேர்வு வினாத்தாள்களை முறையாக வகைப்படுத்தி எளிதாகத் தேட உதவும் வலைத் தளமாகும்.",
      },
      problem: {
        en: "Students preparing for exams often waste significant time hunting for past papers scattered across messaging groups and disorganized folders.",
        ta: "தேர்வுக்குத் தயாராகும் மாணவர்கள் சிதறிய கோப்புகளிலும் குழுக்களிலும் பழைய வினாத்தாள்களைத் தேடுவதில் நேரத்தை இழக்கிறார்கள்.",
      },
      objectives: [
        {
          en: "Centralize examination paper access in an intuitive, searchable web portal.",
          ta: "வினாத்தாள்களை ஒருங்கிணைத்து எளிதாகத் தேடக்கூடிய வலைத் தளத்தை உருவாக்குதல்.",
        },
        {
          en: "Provide clean categorization by subject, grade, or academic track.",
          ta: "பாடம் மற்றும் நிலை அடிப்படையில் தெளிவான வகைப்படுத்தலை வழங்குதல்.",
        },
      ],
      features: [
        {
          en: "Structured examination paper organization and browsing interface.",
          ta: "கட்டமைக்கப்பட்ட வினாத்தாள் ஒழுங்கமைப்பு மற்றும் பார்வை இடைமுகம்.",
        },
        {
          en: "Responsive layout tailored for both desktop study and mobile phone access.",
          ta: "கணினி மற்றும் மொபைல் ஆகிய இரண்டிலும் எளிதாக அணுகும் வடிவமைப்பு.",
        },
      ],
      techStack: [
        { layer: "Frontend", items: ["Web Application", "HTML5", "CSS3", "JavaScript / TypeScript"] },
        { layer: "Domain", items: ["Education Tech", "Document Organization"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Information Architecture", ta: "தகவல் கட்டமைப்பு" },
          summary: {
            en: "Mapped student and tutor lookup patterns to reduce clicks to target papers.",
            ta: "மாணவர்களும் ஆசிரியர்களும் வினாத்தாள்களை விரைவாகக் கண்டறியும் அமைப்பு உருவாக்கப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Designing a clean portal hierarchy that scales as more subjects and past-paper sets are added.",
          ta: "அதிக பாடங்களும் வினாத்தாள்களும் சேரும்போது இடைமுகம் சிக்கலாகாமல் வடிவமைத்தல்.",
        },
      ],
      solutions: [
        {
          en: "Structured modular categorization and clean visual hierarchy for fast scanning.",
          ta: "தெளிவான வகைப்படுத்தல் மற்றும் எளிமையான காட்சி அடுக்கு முறையைப் பயன்படுத்தினேன்.",
        },
      ],
    },
  },
  {
    slug: "zynor-humanize",
    title: "ZYNOR-humanize",
    tagline: {
      en: "JavaScript Web Application for Natural Text Workflow",
      ta: "இயல்பான உரை மேம்பாட்டிற்கான JavaScript வலை செயலி",
    },
    description: {
      en: "A focused JavaScript web application developed under ZYNOR CREATION exploring interactive text processing and clean browser-based utility design.",
      ta: "ZYNOR CREATION இன் கீழ் உருவாக்கப்பட்ட JavaScript வலை செயலி — உரை செயலாக்கம் மற்றும் எளிமையான வலைப் பயன்பாட்டு வடிவமைப்பைக் கொண்டது.",
    },
    category: "Web Applications",
    technologies: ["JavaScript", "HTML5", "CSS3", "Web Application"],
    screenshot: "/projects/zynor-humanize.png",
    githubUrl: "https://github.com/Thaparithan/ZYNOR-humanize",
    repoName: "ZYNOR-humanize",
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "ZYNOR-humanize is a lightweight JavaScript web application demonstrating responsive UI controls and browser-side text utility workflows.",
        ta: "ZYNOR-humanize என்பது இலகுவான JavaScript வலை செயலியாகும்.",
      },
      problem: {
        en: "Users frequently need fast, distraction-free web utilities for refining text clarity without navigating cluttered ad-laden tools.",
        ta: "விளம்பரங்கள் நிறைந்த தளங்கள் இன்றி விரைவான உரை மேம்பாட்டு வலைக் கருவி தேவைப்படுகிறது.",
      },
      objectives: [
        {
          en: "Build a clean, accessible JavaScript web interface with immediate feedback.",
          ta: "வேகமான பதிலளிப்புடன் கூடிய தெளிவான JavaScript இடைமுகத்தை உருவாக்குதல்.",
        },
      ],
      features: [
        {
          en: "Streamlined browser-based JavaScript text workflow.",
          ta: "உலாவியிலேயே இயங்கும் விரைவான JavaScript உரைப் பணிப்பாய்வு.",
        },
        {
          en: "Responsive single-screen layout designed for rapid editing.",
          ta: "விரைவான பயன்பாட்டிற்கான பதிலளிக்கக்கூடிய திரை வடிவமைப்பு.",
        },
      ],
      techStack: [{ layer: "Web Stack", items: ["JavaScript", "HTML5", "CSS3"] }],
      developmentProcess: [
        {
          phase: { en: "Iterative Prototyping", ta: "படிப்படியான உருவாக்கம்" },
          summary: {
            en: "Focused on clean DOM state updates and minimal UI latency.",
            ta: "வேகமான இடைமுகச் செயல்பாட்டிற்கு முக்கியத்துவம் அளிக்கப்பட்டது.",
          },
        },
      ],
      challenges: [
        {
          en: "Maintaining predictable text formatting across varied user inputs.",
          ta: "பல்வேறு உரை உள்ளீடுகளில் சீரான வெளியீட்டைப் பராமரித்தல்.",
        },
      ],
      solutions: [
        {
          en: "Implemented defensive input handling and clean modular JavaScript functions.",
          ta: "தெளிவான JavaScript செயல்பாடுகள் மூலம் உள்ளீடுகளைப் பாதுகாப்பாகக் கையாண்டேன்.",
        },
      ],
    },
  },
  {
    slug: "z-cliping",
    title: "Z-CLIPING",
    tagline: {
      en: "Python-Based Productivity & Media Utility Tool",
      ta: "Python அடிப்படையிலான பயன்பாட்டுக் கருவி",
    },
    description: {
      en: "A Python-based utility tool built to automate repetitive clipping and file-processing tasks with clean scriptability.",
      ta: "தொடர்ச்சியான வெட்டுதல் மற்றும் கோப்புச் செயலாக்கப் பணிகளை எளிதாக்க Python கொண்டு உருவாக்கப்பட்ட பயன்பாட்டுக் கருவி.",
    },
    category: "AI & Software Tools",
    technologies: ["Python", "Automation", "Utility Tool", "Scripting"],
    screenshot: "/projects/z-cliping.png",
    githubUrl: "https://github.com/Thaparithan/Z-CLIPING",
    repoName: "Z-CLIPING",
    isZSeries: true,
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Z-CLIPING is a Python utility tool crafted under ZYNOR CREATION to simplify repetitive clipping workflows through reliable Python scripting.",
        ta: "Z-CLIPING என்பது ZYNOR CREATION இன் கீழ் உருவாக்கப்பட்ட Python பயன்பாட்டுக் கருவியாகும்.",
      },
      problem: {
        en: "Manual repetitive clipping workflows consume unnecessary time when straightforward scripted automation can handle them consistently.",
        ta: "கைமுறையாகச் செய்யும் தொடர்ச்சியான பணிகள் நேரத்தை வீணாக்குகின்றன.",
      },
      objectives: [
        {
          en: "Create a dependable Python utility focused on simplicity and repeatability.",
          ta: "எளிமையும் நம்பகத்தன்மையும் கொண்ட Python கருவியை உருவாக்குதல்.",
        },
      ],
      features: [
        {
          en: "Modular Python utility architecture published openly on GitHub.",
          ta: "GitHub-இல் வெளியிடப்பட்ட கட்டமைக்கப்பட்ட Python கருவி.",
        },
      ],
      techStack: [{ layer: "Core", items: ["Python"] }],
      developmentProcess: [
        {
          phase: { en: "Scripting & Testing", ta: "நிரலாக்கம் & சோதனை" },
          summary: {
            en: "Built and refined Python modules for practical local execution.",
            ta: "நடைமுறைப் பயன்பாட்டிற்கான Python தொகுதிகள் உருவாக்கப்பட்டு சோதிக்கப்பட்டன.",
          },
        },
      ],
      challenges: [
        {
          en: "Ensuring clean error handling across diverse local file paths and inputs.",
          ta: "பல்வேறு கோப்புப் பாதைகளில் பிழைகளைத் தெளிவாகக் கையாளுதல்.",
        },
      ],
      solutions: [
        {
          en: "Structured defensive Python validation and clear console diagnostics.",
          ta: "தெளிவான உள்ளீட்டுச் சரிபார்ப்பு மற்றும் பிழைச் செய்திகளைச் சேர்த்தேன்.",
        },
      ],
    },
  },
  {
    slug: "scholar-desk",
    title: "Scholar Desk",
    tagline: {
      en: "Collaborative Academic & Digital Services Platform (Co-Managed With a Friend)",
      ta: "கல்வி & டிஜிட்டல் சேவைகள் தளம் (நண்பருடன் கூட்டு முயற்சி)",
    },
    description: {
      en: "A web platform developed and currently managed together with a friend to organize university academic support, formatting guidance, and digital services into a structured online experience.",
      ta: "பல்கலைக்கழகக் கல்வி ஆதரவு மற்றும் டிஜிட்டல் சேவைகளை ஒழுங்கமைத்து வழங்க, நண்பருடன் இணைந்து உருவாக்கி நிர்வகிக்கும் வலைத் தளம்.",
    },
    category: "Web Applications",
    technologies: ["Web Platform", "Responsive UI", "Service Workflows", "Vercel"],
    screenshot: "/projects/scholar-desk.png",
    liveUrl: "https://scholar-desk-alpha.vercel.app",
    featured: true,
    isCollaborative: true,
    origin: "manual",
  },
  {
    slug: "thurai-hardware-data-analysis",
    title: "Thurai Hardware — Commercial Data Cleaning & Analysis",
    tagline: {
      en: "Commercial Dataset Cleaning, EDA & Analytical Reporting",
      ta: "வணிகத் தரவு சுத்திகரிப்பு & பகுப்பாய்வு திட்டம்",
    },
    description: {
      en: "An applied data analytics project involving structured commercial dataset cleaning, exploratory data analysis (EDA), and visual reporting using Excel, Python/Jupyter workflows, and Power BI concepts.",
      ta: "வணிகத் தரவுகளைச் சுத்திகரித்தல், ஆய்வுப் பகுப்பாய்வு (EDA) மற்றும் காட்சி அறிக்கையிடல் கொண்ட நடைமுறை தரவுப் பகுப்பாய்வுத் திட்டம்.",
    },
    category: "Data & Analytics",
    technologies: ["Data Cleaning", "EDA", "Power BI", "Jupyter Notebook", "Microsoft Excel"],
    screenshot: "/projects/thurai-hardware.png",
    origin: "manual",
    caseStudy: {
      overview: {
        en: "Focused on transforming raw commercial records for Thurai Hardware into clean, analysis-ready datasets capable of supporting data-driven business decisions.",
        ta: "துரை ஹார்டுவேர் வணிகத் தரவுகளைச் சுத்திகரித்து, தரவு சார்ந்த முடிவெடுத்தலுக்கு ஏற்ற பகுப்பாய்வுத் தரவாக மாற்றிய திட்டம்.",
      },
      problem: {
        en: "Raw retail and hardware commercial records frequently contain inconsistent entries, missing values, formatting irregularities, and duplicate rows that distort reporting.",
        ta: "மூல வணிகத் தரவுகளில் காணப்படும் முரண்பாடுகள், விடுபட்ட மதிப்புகள் மற்றும் நகல் பதிவுகள் துல்லியமான பகுப்பாய்வைத் தடுக்கின்றன.",
      },
      objectives: [
        {
          en: "Audit, standardize, and clean raw commercial datasets reliably.",
          ta: "மூல வணிகத் தரவுகளை முறையாகத் தணிக்கை செய்து சுத்திகரித்தல்.",
        },
        {
          en: "Perform exploratory data analysis (EDA) to surface structured commercial patterns.",
          ta: "வணிகப் போக்குகளைக் கண்டறிய ஆய்வுப் பகுப்பாய்வு (EDA) செய்தல்.",
        },
      ],
      features: [
        {
          en: "Systematic data cleaning pipeline handling anomalies and standardization.",
          ta: "தரவு முரண்பாடுகளைச் சீர்செய்யும் முறையான சுத்திகரிப்புப் பணிப்பாய்வு.",
        },
        {
          en: "Exploratory analytical views built for practical business readability.",
          ta: "எளிதில் புரிந்துகொள்ளக்கூடிய வணிகப் பகுப்பாய்வுக் காட்சிகள்.",
        },
      ],
      techStack: [
        { layer: "Analytics & BI", items: ["Data Cleaning", "EDA", "Power BI", "Jupyter Notebook", "Microsoft Excel"] },
      ],
      developmentProcess: [
        {
          phase: { en: "Profiling & Cleaning", ta: "தரவு ஆய்வு & சுத்திகரிப்பு" },
          summary: {
            en: "Audited columns, normalized formats, and resolved missing or inconsistent entries.",
            ta: "தரவுப் புலங்களை ஆய்வு செய்து சீரான வடிவத்திற்கு மாற்றியமைத்தேன்.",
          },
        },
        {
          phase: { en: "Exploratory Analysis", ta: "ஆய்வுப் பகுப்பாய்வு" },
          summary: {
            en: "Produced structured analytical summaries highlighting actionable observations.",
            ta: "முக்கிய வணிக அவதானிப்புகளை வெளிப்படுத்தும் பகுப்பாய்வுச் சுருக்கங்களை உருவாக்கினேன்.",
          },
        },
      ],
      challenges: [
        {
          en: "Preserving transactional integrity while correcting irregular real-world commercial entries.",
          ta: "உண்மைத் தரவின் நம்பகத்தன்மையைக் காத்துக்கொண்டு பிழைகளைச் சரிசெய்தல்.",
        },
      ],
      solutions: [
        {
          en: "Documented every cleaning rule transparently and validated totals before and after transformations.",
          ta: "ஒவ்வொரு சுத்திகரிப்பு விதியையும் ஆவணப்படுத்தி மாற்றத்திற்கு முன்னும் பின்னும் சரிபார்த்தேன்.",
        },
      ],
    },
  },
  {
    slug: "foodhub-delivery-management",
    title: "FoodHub Delivery Management System",
    tagline: {
      en: "Academic Software Engineering System for Order & Delivery Workflows",
      ta: "உணவு விநியோக மேலாண்மை மென்பொருள் அமைப்பு",
    },
    description: {
      en: "An academic software engineering project modeling end-to-end food order coordination, delivery management workflows, and structured relational database design.",
      ta: "உணவு ஆர்டர் ஒருங்கிணைப்பு, விநியோக மேலாண்மை மற்றும் தரவுத்தள வடிவமைப்பை உள்ளடக்கிய கல்வி மென்பொருள் பொறியியல் திட்டம்.",
    },
    category: "Academic Projects",
    technologies: ["Software Engineering", "SQL", "Database Design", "Application Logic"],
    screenshot: "/projects/foodhub.png",
    origin: "manual",
  },
  {
    slug: "kick-judo-management-system",
    title: "KICK Judo Management System",
    tagline: {
      en: "Academic Club & Training Fee Calculation System",
      ta: "ஜூடோ பயிற்சி மைய மேலாண்மை அமைப்பு",
    },
    description: {
      en: "An academic software application built for managing judo athlete records, training plans, competition categories, and structured fee calculations.",
      ta: "ஜூடோ வீரர்களின் பதிவுகள், பயிற்சித் திட்டங்கள் மற்றும் கட்டணக் கணக்கீடுகளை நிர்வகிக்க உருவாக்கப்பட்ட கல்வி மென்பொருள்.",
    },
    category: "Academic Projects",
    technologies: ["Programming", "OOP", "Validation", "Software Design"],
    screenshot: "/projects/kick-judo.png",
    origin: "manual",
  },
  {
    slug: "velvet-for-vogue",
    title: "Velvet for Vogue",
    tagline: {
      en: "Academic Fashion Retail Web Application",
      ta: "ஆடை வடிவமைப்பு & வணிக வலை செயலி",
    },
    description: {
      en: "An academic web application designed for an apparel and fashion storefront experience, focusing on structured product presentation, navigation, and responsive UI.",
      ta: "ஆடை வணிகத்திற்கான தயாரிப்புக் காட்சிப்படுத்தல் மற்றும் பதிலளிக்கக்கூடிய வலை இடைமுகத்தை மையமாகக் கொண்ட கல்வித் திட்டம்.",
    },
    category: "Academic Projects",
    technologies: ["HTML5", "CSS3", "JavaScript", "SQL", "Responsive Web"],
    screenshot: "/projects/velvet-for-vogue.png",
    origin: "manual",
  },
  {
    slug: "enomy-finance",
    title: "Enomy Finance",
    tagline: {
      en: "Academic Financial Advisory & Calculation Platform",
      ta: "நிதிச் சேவை & கணக்கீட்டு வலை அமைப்பு",
    },
    description: {
      en: "An academic software engineering project addressing currency conversion, investment planning scenarios, and secure financial record architecture.",
      ta: "நாணய மாற்றுதல், முதலீட்டுத் திட்டக் கணக்கீடுகள் மற்றும் பாதுகாப்பான தரவு அமைப்பைக் கொண்ட கல்வித் திட்டம்.",
    },
    category: "Academic Projects",
    technologies: ["Web Engineering", "Database Modeling", "Security Principles", "SQL"],
    screenshot: "/projects/enomy-finance.png",
    origin: "manual",
  },
  {
    slug: "fresh-grocers",
    title: "Fresh Grocers",
    tagline: {
      en: "Academic Grocery Retail & Inventory Web System",
      ta: "மளிகை வணிகம் & இருப்பு மேலாண்மை வலை அமைப்பு",
    },
    description: {
      en: "An academic software system modeling grocery inventory organization, customer ordering workflows, and database-backed product management.",
      ta: "மளிகை இருப்பு ஒழுங்கமைப்பு, வாடிக்கையாளர் ஆர்டர் பணிப்பாய்வு மற்றும் தரவுத்தள மேலாண்மையைக் கொண்ட கல்வித் திட்டம்.",
    },
    category: "Academic Projects",
    technologies: ["Web Development", "Relational DB", "UI Design", "Testing"],
    screenshot: "/projects/fresh-grocers.png",
    origin: "manual",
  },
  {
    slug: "daraz-sri-lanka-research",
    title: "Daraz Sri Lanka Research",
    tagline: {
      en: "Academic E-Commerce Research & Analytical Study",
      ta: "Daraz இலங்கை மின்-வணிக ஆராய்ச்சி & பகுப்பாய்வு",
    },
    description: {
      en: "A structured academic research study examining digital commerce workflows, platform user dynamics, and data-informed observations in the Sri Lankan e-commerce context.",
      ta: "இலங்கை மின்-வணிகச் சூழலில் டிஜிட்டல் வணிகப் பணிப்பாய்வுகள் மற்றும் பயனர் அனுபவங்களை ஆய்வு செய்த கல்வி ஆராய்ச்சித் திட்டம்.",
    },
    category: "Data & Analytics",
    technologies: ["Research Methodology", "Data Analysis", "E-Commerce Study", "Reporting"],
    screenshot: "/projects/daraz-research.png",
    origin: "manual",
  },
];

export function getManualProjectBySlug(slug: string): Project | undefined {
  return MANUAL_PROJECTS.find((p) => p.slug === slug);
}
