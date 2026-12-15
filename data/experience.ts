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
        en: "Reading through each student's complete notes and explaining difficult topics clearly in a way tailored to them.",
        ta: "மாணவர்களின் முழு குறிப்புகளையும் படித்து, அவர்களுக்குப் புரியும் எளிமையான முறையில் கடினமான தலைப்புகளை விளக்குதல்.",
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
    en: "Independent ICT & Mathematics Tutor · University-Level Subject Tutor · Student-Focused Educator",
    ta: "சுயாதீன ICT & கணித ஆசிரியர் · பல்கலைக்கழகப் பாட ஆசிரியர் · மாணவர் மையக் கல்வியாளர்",
  },
  intro: {
    en: "My independent tutoring spans school students, university undergraduates, and international Tamil-speaking learners. Whenever a student brings a doubt or a specific subject they want to learn, I study their full notes thoroughly first and explain every concept clearly in a way that matches how they learn.",
    ta: "எனது சுயாதீன கற்பித்தல் பாடசாலை மாணவர்கள், பல்கலைக்கழக மாணவர்கள் மற்றும் வெளிநாட்டுத் தமிழ் மாணவர்களை உள்ளடக்கியது. எந்தவொரு பாடத்திலும் சந்தேகம் அல்லது கற்பிக்க வேண்டிய தலைப்பு இருந்தால், மாணவர்களின் முழு குறிப்புகளையும் (Notes) முதலில் முழுமையாகப் படித்து, அவர்களுக்குப் பொருத்தமான எளிமையான முறையில் சொல்லிக் கொடுக்கிறேன்.",
  },
  philosophyQuote: {
    en: "When a student comes to me with a doubt or asks me to teach any special subject, I take their full notes, study everything thoroughly myself, and explain it back in a clear, simple way tailored specifically to how they understand best.",
    ta: "என்னிடம் ஒரு மாணவர் எந்தவொரு பாடத்திலும் சந்தேகம் கேட்டாலோ அல்லது கற்பிக்கச் சொன்னாலோ, அவர்களுடைய குறிப்புகளை (Notes) முழுமையாகப் படித்துப் புரிந்துகொண்டு, அவர்களுக்கு ஏற்ற எளிமையான முறையில் தெளிவாகச் சொல்லிக் கொடுப்பேன்.",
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
              en: "Clear breakdowns of subject concepts, lecture notes, and relevant coursework.",
              ta: "விரிவுரைக் குறிப்புகள், தொழில்நுட்பத் தலைப்புகள் மற்றும் பாடநெறி குறித்த தெளிவான விளக்கங்கள்.",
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
              en: "Adapt lessons directly to each student's school or university syllabus notes.",
              ta: "ஒவ்வொரு மாணவரின் பாடத்திட்ட குறிப்புகளுக்கு ஏற்ப தனிப்பயன் முறையில் கற்பித்தல்.",
            },
          ],
        },
      ],
    },
    {
      id: "multidisciplinary-learning",
      badge: { en: "Notes-First Teaching", ta: "குறிப்புகள் வழி கற்பித்தல்" },
      title: {
        en: "Custom Subject Support — Studying Your Notes First",
        ta: "சிறப்புப் பாட ஆதரவு — உங்கள் குறிப்புகளை முழுமையாகப் படித்து கற்பித்தல்",
      },
      accent: "cyan" as const,
      subjects: [
        {
          name: {
            en: "Any Doubt or Special Subject (Beyond ICT & Maths)",
            ta: "ICT & கணிதத்திற்கு அப்பால் சிறப்புப் பாடங்கள்",
          },
          points: [
            {
              en: "Supported students in Science, Business Management, and other specific subjects when requested.",
              ta: "மாணவர்கள் கேட்டபோது அறிவியல், வணிக மேலாண்மை மற்றும் பிற சிறப்புப் பாடங்களிலும் உதவியுள்ளேன்.",
            },
            {
              en: "If you share your complete class notes, slides, or doubt areas, I read and master them fully before teaching you in a simple, personalized style.",
              ta: "உங்கள் முழு பாடக் குறிப்புகள், ஸ்லைடுகள் அல்லது சந்தேகப் பகுதிகளைப் பகிர்ந்தால், அவற்றை முழுமையாகப் படித்து உங்களுக்குப் புரியும் விதத்தில் எளிமையாகக் கற்பிப்பேன்.",
            },
          ],
        },
      ],
    },
  ],
  notesProcess: [
    {
      step: "01",
      title: { en: "Understand the Doubt", ta: "சந்தேகத்தைக் கேட்டறிதல்" },
      text: {
        en: "Listen carefully to the exact topic, question, or concept the student finds difficult.",
        ta: "மாணவருக்குப் புரியாத குறிப்பிட்ட பாடம் அல்லது சந்தேகத்தைத் தெளிவாகக் கேட்டறிதல்.",
      },
    },
    {
      step: "02",
      title: { en: "Collect Full Notes", ta: "முழு குறிப்புகளைப் பெறுதல்" },
      text: {
        en: "Gather the student's actual class notes, lecture slides, syllabus, and exercise sheets.",
        ta: "மாணவரின் பாடக் குறிப்புகள், விரிவுரை ஸ்லைடுகள் மற்றும் பயிற்சித் தாள்களைப் பெறுதல்.",
      },
    },
    {
      step: "03",
      title: { en: "Study Everything Thoroughly", ta: "முழுமையாகப் படித்தல்" },
      text: {
        en: "Read through their entire notes completely so my explanation stays aligned with what they are tested on.",
        ta: "மாணவரின் முழு குறிப்புகளையும் கவனமாகப் படித்து, பாடத்திட்டத்தோடு ஒத்திருக்கும் தெளிவைப் பெறுதல்.",
      },
    },
    {
      step: "04",
      title: { en: "Simplify & Structure", ta: "எளிமைப்படுத்தல்" },
      text: {
        en: "Break heavy technical or academic paragraphs into clean step-by-step examples.",
        ta: "கடினமான கருத்துகளை எளிமையான படிப்படியான உதாரணங்களாகப் பிரித்தல்.",
      },
    },
    {
      step: "05",
      title: { en: "Teach Your Way", ta: "மாணவருக்கு ஏற்ற கற்பித்தல்" },
      text: {
        en: "Explain at the student's pace in English or Tamil until every single doubt feels crystal clear.",
        ta: "ஒவ்வொரு சந்தேகமும் முழுமையாகத் தெளியும் வரை மாணவரின் வேகத்திற்கு ஏற்ப ஆங்கிலம் அல்லது தமிழில் கற்பித்தல்.",
      },
    },
  ],
  strengths: [
    { en: "Full Notes Study & Preparation", ta: "முழு குறிப்புகளையும் படித்துத் தயாரித்தல்" },
    { en: "Student-Tailored Explanations", ta: "மாணவருக்கு ஏற்ற விளக்கம்" },
    { en: "Clear Doubt Resolution", ta: "தெளிவான சந்தேகத் தீர்வு" },
    { en: "Subject Simplification", ta: "பாட எளிமைப்படுத்தல்" },
    { en: "Tamil-Medium Teaching", ta: "தமிழ் மொழி கற்பித்தல்" },
    { en: "Technical Education", ta: "தொழில்நுட்பக் கல்வி" },
    { en: "Problem-Solving", ta: "சிக்கல் தீர்த்தல்" },
    { en: "Communication Skills", ta: "தொடர்பாடல் திறன்" },
    { en: "Adaptability Across Subjects", ta: "பல்வேறு பாடங்களுக்கான தகவமைப்பு" },
  ] satisfies LocalizedText[],
  authoredMaterials: [
    {
      badge: { en: "University Study Guides", ta: "பல்கலைக்கழக வழிகாட்டிகள்" },
      title: {
        en: "Database Systems (ER & EER Modeling) — Original Q&A & Lecture Decks",
        ta: "தரவுத்தள அமைப்புகள் (ER & EER மாதிரி) — சொந்த Q&A & விளக்கக்காட்சிகள்",
      },
      summary: {
        en: "Authored structured English study guides, ER/EER diagram Q&A handbooks, and lecture presentation decks supporting state university undergraduate Database Systems (CSC1223) learners.",
        ta: "பல்கலைக்கழக தரவுத்தளப் பாடத்திற்காக (CSC1223) ER/EER வரைபட வினா-விடைக் கையேடுகள் மற்றும் பாட விளக்கக்காட்சிகளைச் சொந்தமாக உருவாக்கியுள்ளேன்.",
      },
    },
    {
      badge: { en: "Programming Mentorship", ta: "நிரலாக்க வழிகாட்டல்" },
      title: {
        en: "Object-Oriented Programming (Java) — Practical & Q&A Handbooks",
        ta: "பொருள் நோக்கு நிரலாக்கம் (Java OOP) — செய்முறை & வினா-விடை வழிகாட்டி",
      },
      summary: {
        en: "Prepared step-by-step Java OOP practical guides, solved conceptual Q&A booklets, and Computer Science fundamentals summaries (OS, CPU, Memory, Linux/UNIX, Networking).",
        ta: "Java OOP செய்முறைக் கையேடுகள், வினா-விடைத் தொகுப்புகள் மற்றும் கணினி அறிவியல் அடிப்படைக் குறிப்புகளை (OS, CPU, Linux, Networking) உருவாக்கியுள்ளேன்.",
      },
    },
    {
      badge: { en: "Assessment Authoring", ta: "வினாத்தாள் வடிவமைப்பு" },
      title: {
        en: "Bilingual School & Early-Childhood Exam Papers + Marking Schemes",
        ta: "இருமொழி பாடசாலை & முன்பள்ளி வினாத்தாள்கள் + மதிப்பீட்டுத் திட்டங்கள்",
      },
      summary: {
        en: "Designed print-ready Tamil & English term exam papers and marking schemes across early-childhood (Ages 3–5), primary grades (Grade 1–2), and Grade 10 multi-subject archives powering Z-EXAM.",
        ta: "முன்பள்ளி (வயது 3–5), ஆரம்பப் பிரிவு (தரம் 1–2) மற்றும் தரம் 10 பல-பாடத் தேர்வுகளுக்கான அச்சுக்குத் தயாரான தமிழ்/ஆங்கில வினாத்தாள்கள் & மதிப்பீட்டுத் திட்டங்கள்.",
      },
    },
  ],
  disclaimer: {
    en: "All teaching activities are conducted as independent tutoring and personalized educational support — not institutional employment.",
    ta: "அனைத்து கற்பித்தல் நடவடிக்கைகளும் சுயாதீன ஆசிரியர் சேவை மற்றும் தனிப்பயன் கல்வி ஆதரவாக வழங்கப்படுகின்றன.",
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
    screenshot: "/projects/real-scholar-desk.jpg",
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
    en: "All 6 children's titles below are verified completed KDP book packages (print-ready covers, interiors, and QC checks) created under zynor kids — no fabricated sales figures, rankings, or unverified Amazon links are displayed.",
    ta: "கீழே காட்டப்பட்டுள்ள 6 புத்தகங்களும் zynor kids பெயரில் முழுமையாக வடிவமைக்கப்பட்ட அச்சுக்குத் தயாரான KDP தொகுப்புகள் ஆகும் — கற்பனையான விற்பனை எண்களோ தரவரிசைகளோ காட்டப்படாது.",
  },
  publishedBooks: [
    {
      title: "My First Animals Coloring Book",
      subtitle: {
        en: "50 Cute & Easy Animal Coloring Pages · Ages 3–8",
        ta: "50 எளிய விலங்கு வண்ணம் தீட்டும் பக்கங்கள் · வயது 3–8",
      },
      status: { en: "Print-Ready KDP Edition", ta: "அச்சுக்குத் தயாரான KDP பதிப்பு" },
      format: "8.5 × 11 in · Paperback Interior + Full Wrap Cover + QC",
      coverImage: "/assets/kdp-animals-cover.jpg",
    },
    {
      title: "My First ABC Coloring Book",
      subtitle: {
        en: "Early Alphabet Recognition & Coloring Edition",
        ta: "ஆரம்ப ஆங்கில எழுத்து அறிமுகம் & வண்ணப் புத்தகம்",
      },
      status: { en: "Print-Ready KDP Edition", ta: "அச்சுக்குத் தயாரான KDP பதிப்பு" },
      format: "Paperback Interior + Cover + KDP Publishing Info & QC",
    },
    {
      title: "My First Numbers Coloring Book",
      subtitle: {
        en: "Foundational Number Learning & Coloring Edition",
        ta: "எண்கள் கற்றல் & வண்ணம் தீட்டும் பயிற்சிப் புத்தகம்",
      },
      status: { en: "Print-Ready KDP Edition", ta: "அச்சுக்குத் தயாரான KDP பதிப்பு" },
      format: "Paperback Interior + Cover + Metadata & QC Report",
    },
    {
      title: "ZYNOR Kids Alphabet Workbook",
      subtitle: {
        en: "Guided Letter Tracing & Early Literacy Practice",
        ta: "ஆங்கில எழுத்துப் பயிற்சி & வாசிப்பு அடிப்படை ஏடு",
      },
      status: { en: "Print-Ready KDP Edition", ta: "அச்சுக்குத் தயாரான KDP பதிப்பு" },
      format: "Activity Workbook · Cover + Print-Ready Interior PDF",
    },
    {
      title: "ZYNOR Kids Math Workbook",
      subtitle: {
        en: "Early Numeracy, Counting & Arithmetic Exercises",
        ta: "ஆரம்ப கணிதம், எண்ணுதல் & கூட்டல்-கழித்தல் பயிற்சி ஏடு",
      },
      status: { en: "Print-Ready KDP Edition", ta: "அச்சுக்குத் தயாரான KDP பதிப்பு" },
      format: "Activity Workbook · Cover + Print-Ready Interior PDF",
    },
    {
      title: "ZYNOR Kids Handwriting Workbook",
      subtitle: {
        en: "Structured Penmanship & Guided Writing Practice",
        ta: "அழகான கையெழுத்துப் பயிற்சி ஏடு",
      },
      status: { en: "Print-Ready KDP Edition", ta: "அச்சுக்குத் தயாரான KDP பதிப்பு" },
      format: "Activity Workbook · Cover + Print-Ready Interior PDF",
    },
  ],
};
