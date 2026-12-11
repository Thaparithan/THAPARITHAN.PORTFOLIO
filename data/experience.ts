import type { ExperienceItem, LocalizedText } from "@/types/portfolio";

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "freelance-web-tech",
    role: {
      en: "Freelance Web Developer & Technical Support",
      ta: "சுயாதீன வலை உருவாக்குநர் & தொழில்நுட்ப ஆதரவு",
    },
    organization: {
      en: "Independent / Project-Based",
      ta: "சுயாதீன / திட்ட அடிப்படையில்",
    },
    period: {
      en: "Project-Based",
      ta: "திட்ட அடிப்படையில்",
    },
    type: {
      en: "Web & Engineering",
      ta: "வலை & பொறியியல்",
    },
    accent: "cyan",
    highlights: [
      {
        en: "Responsive website development tailored to practical client requirements.",
        ta: "வாடிக்கையாளர் தேவைகளுக்கு ஏற்ப நவீன பதிலளிக்கக்கூடிய இணையதள உருவாக்கம்.",
      },
      {
        en: "Clean UI implementation with attention to usability and visual consistency.",
        ta: "பயன்பாட்டு எளிமை மற்றும் காட்சித் தரத்துடன் இடைமுக (UI) உருவாக்கம்.",
      },
      {
        en: "Systematic testing, debugging, and ongoing technical support.",
        ta: "முறையான சோதனை, பிழைத்திருத்தம் மற்றும் தொடர்ச்சியான தொழில்நுட்ப ஆதரவு.",
      },
    ],
  },
  {
    id: "ict-instructor",
    role: {
      en: "ICT Instructor & Technical Tutor",
      ta: "ICT பயிற்றுவிப்பாளர் & தொழில்நுட்ப ஆசிரியர்",
    },
    organization: {
      en: "Independent",
      ta: "சுயாதீன கற்பித்தல்",
    },
    period: {
      en: "Feb 2024 – Present",
      ta: "பிப்ரவரி 2024 – தற்போது வரை",
    },
    type: {
      en: "Education & Mentoring",
      ta: "கல்வி & வழிகாட்டல்",
    },
    accent: "violet",
    highlights: [
      {
        en: "Structured ICT, programming, and Mathematics instruction across school and university levels.",
        ta: "பாடசாலை மற்றும் பல்கலைக்கழக நிலைகளில் கட்டமைக்கப்பட்ட ICT, நிரலாக்கம் மற்றும் கணிதக் கற்பித்தல்.",
      },
      {
        en: "Dedicated student guidance for local learners and international Tamil-speaking students.",
        ta: "உள்நாட்டு மற்றும் வெளிநாட்டுத் தமிழ் மாணவர்களுக்கான தனிப்பயன் கல்வி வழிகாட்டல்.",
      },
      {
        en: "Simplifying complex technical and academic concepts through clear step-by-step explanations.",
        ta: "சிக்கலான தொழில்நுட்பக் கருத்துகளை எளிமையான படிப்படியான விளக்கங்களாக மாற்றி கற்பித்தல்.",
      },
    ],
  },
  {
    id: "freelance-content-creator",
    role: {
      en: "Freelance Document & Visual Content Creator",
      ta: "சுயாதீன ஆவண & காட்சி உள்ளடக்க வடிவமைப்பாளர்",
    },
    organization: {
      en: "Fiverr / Remote",
      ta: "Fiverr / தொலைநிலை",
    },
    period: {
      en: "Mar 2023 – Present",
      ta: "மார்ச் 2023 – தற்போது வரை",
    },
    type: {
      en: "Creative & Digital Services",
      ta: "படைப்பு & டிஜிட்டல் சேவைகள்",
    },
    accent: "emerald",
    highlights: [
      {
        en: "Designing structured presentations, promotional posters, logos, and professional documents.",
        ta: "தொழில்முறை விளக்கக்காட்சிகள், சுவரொட்டிகள், சின்னங்கள் (Logos) மற்றும் ஆவண வடிவமைப்பு.",
      },
      {
        en: "Delivering client-based visual content and clean document layouts remotely.",
        ta: "வாடிக்கையாளர் தேவைகளுக்கு ஏற்ப தொலைநிலையில் நேர்த்தியான காட்சி மற்றும் ஆவணத் தீர்வுகள்.",
      },
    ],
  },
];

export const TEACHING_SECTION = {
  title: {
    en: "Teaching, Education & Knowledge Sharing",
    ta: "கற்பித்தல், கல்வி & அறிவுப் பகிர்வு",
  },
  roleTitle: {
    en: "Independent ICT & Mathematics Tutor · University-Level Subject Tutor · Multidisciplinary Educator",
    ta: "சுயாதீன ICT & கணித ஆசிரியர் · பல்கலைக்கழகப் பாட ஆசிரியர் · பல்துறை கல்வியாளர்",
  },
  intro: {
    en: "My independent tutoring spans school students, university undergraduates, and international Tamil-speaking learners — centered on clarity, structured problem-solving, and research-backed preparation.",
    ta: "எனது சுயாதீன கற்பித்தல் பாடசாலை மாணவர்கள், பல்கலைக்கழக மாணவர்கள் மற்றும் வெளிநாட்டுத் தமிழ் மாணவர்களை உள்ளடக்கியது — தெளிவான விளக்கம், கட்டமைக்கப்பட்ட சிக்கல் தீர்வு மற்றும் ஆராய்ச்சி அடிப்படையிலான தயாரிப்பில் கவனம் செலுத்துகிறது.",
  },
  philosophyQuote: {
    en: "I don't limit myself to what I already know. If a student wants to understand something, I am willing to learn, research and prepare so I can explain it in a way they can understand.",
    ta: "நான் ஏற்கனவே அறிந்தவற்றோடு என்னைக் கட்டுப்படுத்திக் கொள்வதில்லை. ஒரு மாணவர் எதையாவது புரிந்து கொள்ள விரும்பினால், அதை ஆராய்ந்து கற்று, அவர்களுக்குப் புரியும் எளிமையான முறையில் விளக்க நான் எப்போதும் தயாராக இருக்கிறேன்.",
  },
  cards: [
    {
      id: "school-education",
      badge: { en: "School Education", ta: "பாடசாலைக் கல்வி" },
      title: { en: "School-Level Teaching", ta: "பாடசாலை நிலை கற்பித்தல்" },
      accent: "cyan" as const,
      subjects: [
        {
          name: {
            en: "ICT — Grade 6 to Advanced Level (A/L)",
            ta: "ICT — தரம் 6 முதல் உயர்தரம் (A/L) வரை",
          },
          points: [
            {
              en: "Teach Information and Communication Technology from Grade 6 through Advanced Level.",
              ta: "தரம் 6 முதல் உயர்தரம் வரை தகவல் தொடர்பாடல் தொழில்நுட்பம் கற்பித்தல்.",
            },
            {
              en: "Explain technical concepts through structured lessons and practical examples.",
              ta: "கட்டமைக்கப்பட்ட பாடங்கள் மற்றும் நடைமுறை எடுத்துக்காட்டுகளுடன் விளக்குதல்.",
            },
            {
              en: "Build strong ICT fundamentals and clear conceptual understanding.",
              ta: "ICT அடிப்படைகள் மற்றும் பாடத்திட்டத் தெளிவை வலுப்படுத்துதல்.",
            },
          ],
        },
        {
          name: {
            en: "Mathematics — Grade 6 to Grade 11",
            ta: "கணிதம் — தரம் 6 முதல் தரம் 11 வரை",
          },
          points: [
            {
              en: "Step-by-step explanation of mathematical concepts and problem structures.",
              ta: "கணிதக் கருத்துகளைப் படிப்படியாக எளிமைப்படுத்தி விளக்குதல்.",
            },
            {
              en: "Focused guidance to strengthen analytical thinking and problem-solving confidence.",
              ta: "பகுப்பாய்வு சிந்தனை மற்றும் கணிதச் சிக்கல் தீர்க்கும் திறனை மேம்படுத்துதல்.",
            },
          ],
        },
      ],
    },
    {
      id: "university-education",
      badge: { en: "University Education", ta: "பல்கலைக்கழகக் கல்வி" },
      title: { en: "University-Level Teaching", ta: "பல்கலைக்கழக நிலை கற்பித்தல்" },
      accent: "violet" as const,
      subjects: [
        {
          name: {
            en: "State University Students",
            ta: "அரசுப் பல்கலைக்கழக மாணவர்கள்",
          },
          points: [
            {
              en: "Teaching and academic guidance for semester-based ICT subjects.",
              ta: "பருவ அடிப்படையிலான ICT பாடங்களுக்கான கற்பித்தல் மற்றும் கல்வி வழிகாட்டல்.",
            },
            {
              en: "Clear breakdowns of subject concepts, technical topics, and relevant coursework.",
              ta: "தொழில்நுட்பத் தலைப்புகள் மற்றும் பாடநெறி தொடர்பான தெளிவான விளக்கங்கள்.",
            },
          ],
        },
        {
          name: {
            en: "Open University Students",
            ta: "திறந்த பல்கலைக்கழக மாணவர்கள்",
          },
          points: [
            {
              en: "Teaching ICT Skills Development subjects with practical walkthroughs.",
              ta: "ICT திறன் மேம்பாட்டுப் பாடங்களை நடைமுறை வழிகாட்டலுடன் கற்பித்தல்.",
            },
            {
              en: "Helping learners apply ICT fundamentals confidently in coursework and practice.",
              ta: "பாடக் கருத்துகளையும் நடைமுறைப் பயன்பாடுகளையும் தெளிவாகப் புரிந்துகொள்ள உதவுதல்.",
            },
          ],
        },
      ],
    },
    {
      id: "international-tamil",
      badge: { en: "Global Reach", ta: "சர்வதேச மாணவர்கள்" },
      title: {
        en: "International Tamil-Speaking Students",
        ta: "வெளிநாட்டுத் தமிழ் மாணவர்கள்",
      },
      accent: "emerald" as const,
      subjects: [
        {
          name: {
            en: "Tamil-Medium ICT Instruction Abroad",
            ta: "வெளிநாடுகளில் வசிக்கும் மாணவர்களுக்குத் தமிழில் ICT",
          },
          points: [
            {
              en: "Teach ICT to Tamil-speaking students living in foreign countries.",
              ta: "வெளிநாடுகளில் வாழும் தமிழ் பேசும் மாணவர்களுக்கு ICT கற்பித்தல்.",
            },
            {
              en: "Deliver clear explanations in Tamil so complex technical concepts feel approachable.",
              ta: "சிக்கலான தொழில்நுட்பக் கருத்துகளைத் தமிழில் எளிமையாக விளக்குதல்.",
            },
            {
              en: "Adapt instruction across diverse international curricula and learning backgrounds.",
              ta: "பல்வேறு சர்வதேசக் கல்விப் பின்னணிகளுக்கு ஏற்ப தனிப்பயன் ஆதரவு வழங்குதல்.",
            },
          ],
        },
      ],
    },
    {
      id: "multidisciplinary-learning",
      badge: { en: "Research-Based", ta: "ஆராய்ச்சி அடிப்படை" },
      title: {
        en: "Multidisciplinary Teaching & Research-Based Learning",
        ta: "பல்துறை கற்பித்தல் & ஆராய்ச்சி அடிப்படையிலான கற்றல்",
      },
      accent: "cyan" as const,
      subjects: [
        {
          name: {
            en: "Beyond ICT & Mathematics",
            ta: "ICT & கணிதத்திற்கு அப்பால்",
          },
          points: [
            {
              en: "Supported learners across Science, Business Management, and additional academic topics.",
              ta: "அறிவியல், வணிக மேலாண்மை மற்றும் பிற கல்வித் தலைப்புகளிலும் மாணவர்களுக்கு வழிகாட்டியுள்ளேன்.",
            },
            {
              en: "When a student brings a challenging topic, I independently study textbooks and references before teaching it clearly.",
              ta: "மாணவர் கடினமான தலைப்பைக் கொண்டு வரும்போது, பாடநூல்கள் மற்றும் நம்பகமான வளங்களை ஆராய்ந்து எளிமையாகக் கற்பிக்கிறேன்.",
            },
          ],
        },
      ],
    },
  ],
  researchProcess: [
    {
      step: "01",
      title: { en: "Diagnose Difficulty", ta: "கற்றல் சிரமத்தை அறிதல்" },
      text: {
        en: "Understand the student's specific learning difficulty and current foundation.",
        ta: "மாணவரின் கற்றல் சிரமத்தையும் தற்போதைய புரிதலையும் அறிந்துகொள்ளுதல்.",
      },
    },
    {
      step: "02",
      title: { en: "Map Materials", ta: "பாட வளங்களைத் தொகுத்தல்" },
      text: {
        en: "Identify the exact subject scope, syllabus objectives, and study materials.",
        ta: "பாடப்பரப்பு, தலைப்பு மற்றும் தொடர்புடைய பாட வளங்களை அடையாளம் காணுதல்.",
      },
    },
    {
      step: "03",
      title: { en: "Deep Research", ta: "ஆழமான ஆராய்ச்சி" },
      text: {
        en: "Research the topic thoroughly via textbooks, references, and reliable learning resources.",
        ta: "பாடநூல்கள், குறிப்பு நூல்கள் மற்றும் நம்பகமான வளங்களின் மூலம் ஆழமாக ஆராய்தல்.",
      },
    },
    {
      step: "04",
      title: { en: "Build Mastery", ta: "சுய புரிதலை உருவாக்குதல்" },
      text: {
        en: "Develop my own structured conceptual mastery before the session.",
        ta: "கற்பிப்பதற்கு முன் தலைப்பில் முழுமையான தெளிவான புரிதலை வளர்த்தல்.",
      },
    },
    {
      step: "05",
      title: { en: "Structured Delivery", ta: "எளிமையான விளக்கம்" },
      text: {
        en: "Explain the topic in a simple, structured, and genuinely understandable way.",
        ta: "எளிமையான, கட்டமைக்கப்பட்ட மற்றும் தெளிவாகப் புரியும் வகையில் கற்பித்தல்.",
      },
    },
  ],
  strengths: [
    { en: "Independent Learning", ta: "சுயாதீன கற்றல்" },
    { en: "Research-Based Preparation", ta: "ஆராய்ச்சி அடிப்படையிலான தயாரிப்பு" },
    { en: "Knowledge Sharing", ta: "அறிவுப் பகிர்வு" },
    { en: "Subject Simplification", ta: "பாட எளிமைப்படுத்தல்" },
    { en: "Tamil-Medium Teaching", ta: "தமிழ் மொழி கற்பித்தல்" },
    { en: "Technical Education", ta: "தொழில்நுட்பக் கல்வி" },
    { en: "Problem-Solving", ta: "சிக்கல் தீர்த்தல்" },
    { en: "Communication Skills", ta: "தொடர்பாடல் திறன்" },
    { en: "Adaptability Across Subjects", ta: "பல்வேறு பாடங்களுக்கான தகவமைப்பு" },
  ] satisfies LocalizedText[],
  disclaimer: {
    en: "All teaching activities are conducted as independent tutoring and educational support — not institutional employment.",
    ta: "அனைத்து கற்பித்தல் நடவடிக்கைகளும் சுயாதீன ஆசிரியர் சேவை மற்றும் கல்வி ஆதரவாக வழங்கப்படுகின்றன.",
  },
};

export const FREELANCING_SECTION = {
  title: {
    en: "Independent Freelancing & Digital Services",
    ta: "சுயாதீன சேவைகள் & டிஜிட்டல் தீர்வுகள்",
  },
  subtitle: {
    en: "Delivering AI-assisted workflows, visual design, ethical academic guidance, and digital productivity solutions for individuals, students, and businesses.",
    ta: "தனிநபர்கள், மாணவர்கள் மற்றும் வணிகங்களுக்கான AI உதவியுடன் கூடிய சேவைகள், வடிவமைப்பு, கல்வி வழிகாட்டல் மற்றும் டிஜிட்டல் தீர்வுகள்.",
  },
  aiServices: [
    { en: "AI-assisted project development", ta: "AI உதவியுடன் திட்ட உருவாக்கம்" },
    { en: "Logo and brand design", ta: "சின்னம் (Logo) மற்றும் அடையாள வடிவமைப்பு" },
    { en: "Poster and graphic design", ta: "சுவரொட்டி மற்றும் வரைகலை வடிவமைப்பு" },
    { en: "Microsoft Word document creation and formatting", ta: "MS Word ஆவண உருவாக்கம் & வடிவமைப்பு" },
    { en: "Microsoft Excel spreadsheets and data organization", ta: "MS Excel விரிதாள்கள் & தரவு ஒழுங்கமைப்பு" },
    { en: "PowerPoint presentations", ta: "PowerPoint விளக்கக்காட்சிகள்" },
    { en: "Document formatting and professional content preparation", ta: "தொழில்முறை ஆவண வடிவமைப்பு & உள்ளடக்கத் தயாரிப்பு" },
    { en: "Digital productivity solutions", ta: "டிஜிட்டல் உற்பத்தித்திறன் தீர்வுகள்" },
  ] satisfies LocalizedText[],
  academicSupport: [
    { en: "Assignment guidance and formatting", ta: "பாட ஒப்படைப்பு வழிகாட்டல் & வடிவமைப்பு" },
    { en: "Document preparation", ta: "ஆவணத் தயாரிப்பு" },
    { en: "Presentation creation", ta: "விளக்கக்காட்சி உருவாக்கம்" },
    { en: "Research organization", ta: "ஆராய்ச்சி ஒழுங்கமைப்பு" },
    { en: "Project planning and technical assistance", ta: "திட்டமிடல் & தொழில்நுட்ப வழிகாட்டல்" },
    { en: "Word, Excel and PowerPoint support", ta: "Word, Excel & PowerPoint ஆதரவு" },
  ] satisfies LocalizedText[],
  academicIntegrityNotice: {
    en: "Ethical Academic Support Policy: All academic support is strictly provided as learning guidance, tutoring, formatting, research organization, and technical mentorship — empowering students to learn and complete their own work with integrity.",
    ta: "கல்வி நெறிமுறைக் கொள்கை: அனைத்து கல்வி ஆதரவுகளும் கற்றல் வழிகாட்டல், பயிற்சி, ஆவண வடிவமைப்பு மற்றும் தொழில்நுட்ப ஆலோசனையாக மட்டுமே வழங்கப்படுகின்றன — மாணவர்கள் தங்கள் சொந்த முயற்சியில் கற்று முன்னேற உதவுவதே நோக்கம்.",
  },
  scholarDesk: {
    name: "Scholar Desk",
    badge: {
      en: "Collaborative Platform · Developed & Managed With a Friend",
      ta: "கூட்டு முயற்சி தளம் · நண்பருடன் இணைந்து உருவாக்கப்பட்டு நிர்வகிக்கப்படுகிறது",
    },
    url: "https://scholar-desk-alpha.vercel.app",
    screenshot: "/projects/scholar-desk.png",
    description: {
      en: "Scholar Desk is a dedicated online platform that I developed and currently co-manage together with a friend to organize university-related academic support and digital services. Growing out of my earlier independent freelancing, it structures service requests into a cleaner, more accessible digital workflow.",
      ta: "Scholar Desk என்பது பல்கலைக்கழகம் சார்ந்த கல்வி ஆதரவு மற்றும் டிஜிட்டல் சேவைகளை ஒழுங்கமைத்து வழங்க, எனது நண்பருடன் இணைந்து நான் உருவாக்கி நிர்வகிக்கும் இணையத் தளமாகும். முன்னர் சுயாதீனமாக வழங்கி வந்த சேவைகளை முறையான இணையப் பணிப்பாய்வாக மேம்படுத்தும் அடுத்த கட்ட முயற்சி இதுவாகும்.",
    },
    note: {
      en: "Collaborative initiative co-managed with a friend — not presented as an individually owned company.",
      ta: "நண்பருடன் இணைந்து நிர்வகிக்கப்படும் கூட்டு முயற்சி — தனிநபர் நிறுவனமாக அல்ல.",
    },
  },
  demonstratedSkills: [
    { en: "Freelancing", ta: "சுயாதீனப் பணி" },
    { en: "Client Communication", ta: "வாடிக்கையாளர் தொடர்பாடல்" },
    { en: "AI-Assisted Workflows", ta: "AI உதவியுடன் பணிப்பாய்வு" },
    { en: "Digital Product Creation", ta: "டிஜிட்டல் தயாரிப்பு உருவாக்கம்" },
    { en: "Document & Presentation Design", ta: "ஆவண & விளக்கக்காட்சி வடிவமைப்பு" },
    { en: "Problem-Solving", ta: "சிக்கல் தீர்த்தல்" },
    { en: "Project Coordination", ta: "திட்ட ஒருங்கிணைப்பு" },
    { en: "Independent Entrepreneurship", ta: "சுயாதீன தொழில்முனைவு" },
  ] satisfies LocalizedText[],
};

export const KDP_PUBLISHING = {
  title: {
    en: "Amazon KDP — Independent Publishing",
    ta: "Amazon KDP — சுயாதீன நூல் பதிப்பு",
  },
  badge: {
    en: "Independent Publishing Initiative · Separate From Software Projects",
    ta: "சுயாதீன பதிப்பு முயற்சி · மென்பொருள் திட்டங்களிலிருந்து தனித்து",
  },
  authorName: "zynor kids",
  intro: {
    en: "Alongside software engineering, I explore independent digital publishing and creative product creation through Amazon Kindle Direct Publishing (KDP) under the author name zynor kids — reflecting my interest in digital entrepreneurship and building independent creative products.",
    ta: "மென்பொருள் பொறியியலுடன் இணைந்து, zynor kids என்ற எழுத்தாளர் பெயரில் Amazon Kindle Direct Publishing (KDP) மூலம் டிஜிட்டல் பதிப்பு மற்றும் குழந்தைகள் கல்விப் புத்தக உருவாக்கத்தில் ஈடுபட்டு வருகிறேன்.",
  },
  activities: [
    { en: "Developing book concepts and educational content ideas", ta: "புத்தகக் கருத்தாக்கங்கள் & கல்வி உள்ளடக்கங்களை உருவாக்குதல்" },
    { en: "Creating children's educational books and activity workbooks", ta: "குழந்தைகள் கல்விப் புத்தகங்கள் & பயிற்சி ஏடுகள் உருவாக்கம்" },
    { en: "Designing print-ready book interiors and covers", ta: "புத்தக உட்பக்கங்கள் & அட்டைப்பட வடிவமைப்பு" },
    { en: "Preparing publishing-ready digital products", ta: "வெளியீட்டிற்குத் தயாரான டிஜிட்டல் தயாரிப்புகளை உருவாக்குதல்" },
    { en: "Publishing books through Amazon KDP", ta: "Amazon KDP தளத்தில் புத்தகங்களை வெளியிடுதல்" },
    { en: "Exploring product presentation, market research, and self-publishing workflows", ta: "தயாரிப்பு விளக்கம், சந்தை ஆய்வு & சுய-பதிப்பு பணிப்பாய்வுகள்" },
  ] satisfies LocalizedText[],
  catalogNote: {
    en: "Verified published titles under zynor kids can be linked here as catalog entries are formally added — no fabricated sales figures, rankings, or titles are shown.",
    ta: "zynor kids பெயரில் வெளியிடப்படும் சரிபார்க்கப்பட்ட புத்தகப் பட்டியல்கள் மட்டுமே இங்கு சேர்க்கப்படும் — கற்பனையான விற்பனை எண்களோ தரவரிசைகளோ காட்டப்படாது.",
  },
  publishedBooks: [] as {
    title: string;
    subtitle?: string;
    amazonUrl: string;
    format: string;
  }[],
};
