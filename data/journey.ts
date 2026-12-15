import type { LegacyMilestone, LocalizedText, RoadmapStage } from "@/types/portfolio";

export const ZYNOR_ROADMAP_STAGES: RoadmapStage[] = [
  {
    stage: 1,
    code: "STAGE 01",
    title: { en: "HND Foundation", ta: "HND அடித்தளம்" },
    status: "current",
    statusLabel: { en: "HND Completed · Waiting Results", ta: "HND நிறைவு · முடிவுகள் எதிர்பார்ப்பு" },
    description: {
      en: "Completed the Pearson UK HND in Software Engineering alongside diplomas and practical full-stack & Android programming foundations.",
      ta: "Pearson UK மென்பொருள் பொறியியல் HND மற்றும் நடைமுறை நிரலாக்க அடித்தளத்தை நிறைவு செய்தல்.",
    },
    accent: "cyan",
  },
  {
    stage: 2,
    code: "STAGE 02",
    title: { en: "ZYNOR CREATION", ta: "ZYNOR CREATION" },
    status: "active",
    statusLabel: { en: "Active Now · Building Products", ta: "தற்போது செயல்பாட்டில் · உருவாக்கம்" },
    description: {
      en: "Building real-world products — Z-EXAM, Z Scan, Scholar Desk, Z-editz, and practical AI/web tools published openly on GitHub.",
      ta: "Z-EXAM, Z Scan, Scholar Desk, Z-editz உள்ளிட்ட நடைமுறை செயலிகள் மற்றும் டிஜிட்டல் தயாரிப்புகளை உருவாக்கி GitHub-இல் வெளியிடுதல்.",
    },
    accent: "cyan",
  },
  {
    stage: 3,
    code: "STAGE 03",
    title: { en: "Data Science Top-Up", ta: "Data Science Top-Up" },
    status: "upcoming",
    statusLabel: { en: "Planned · Feb 2027", ta: "திட்டமிடல் · பிப்ரவரி 2027" },
    description: {
      en: "Advancing into Data Science, statistical thinking, analytics, machine learning, and intelligent data-driven technology systems.",
      ta: "தரவு அறிவியல், புள்ளியியல் சிந்தனை, இயந்திரக் கற்றல் மற்றும் நுண்ணறிவு அமைப்புகளில் நிபுணத்துவம் பெறுதல்.",
    },
    accent: "violet",
  },
  {
    stage: 4,
    code: "STAGE 04",
    title: { en: "Master's in Dubai", ta: "துபாயில் முதுகலைப் பட்டம்" },
    status: "vision",
    statusLabel: { en: "Future Milestone · Dubai", ta: "எதிர்கால மைல்கல் · துபாய்" },
    description: {
      en: "Moving to Dubai to pursue a Master's degree, gain international exposure, expand global professional networks, and sharpen advanced engineering mastery.",
      ta: "துபாய்க்குச் சென்று முதுகலைப் பட்டம் (Master's) பயின்று சர்வதேச அனுபவம் மற்றும் உலகளாவிய தொழில்முறைத் தொடர்புகளை உருவாக்குதல்.",
    },
    accent: "violet",
  },
  {
    stage: 5,
    code: "STAGE 05",
    title: { en: "PhD Excellence", ta: "முனைவர் பட்டம் (PhD)" },
    status: "vision",
    statusLabel: { en: "Ultimate Academic Goal", ta: "உச்ச கல்வி இலக்கு" },
    description: {
      en: "Continuing higher academic research and achieving a PhD — contributing original ideas at the frontier of computing and AI.",
      ta: "மேம்பட்ட ஆராய்ச்சியைத் தொடர்ந்து முனைவர் பட்டம் (PhD) பெற்று தொழில்நுட்பத் துறையில் ஆழமான பங்களிப்பு வழங்குதல்.",
    },
    accent: "emerald",
  },
  {
    stage: 6,
    code: "STAGE 06",
    title: { en: "ZYNOR TECH — Dubai HQ", ta: "ZYNOR TECH — துபாய் தலைமையகம்" },
    status: "vision",
    statusLabel: { en: "Global Company Vision", ta: "உலகளாவிய நிறுவன இலக்கு" },
    description: {
      en: "Establishing ZYNOR TECH in Dubai and expanding worldwide — creating groundbreaking technologies, solving real-world problems, and generating employment opportunities.",
      ta: "துபாயைத் தலைமையிடமாகக் கொண்டு ZYNOR TECH நிறுவனத்தை நிறுவி உலகளவில் விரிவுபடுத்துதல் — புரட்சிகர தொழில்நுட்பங்களும் வேலைவாய்ப்புகளும் உருவாக்குதல்.",
    },
    accent: "emerald",
  },
];

export const ROADMAP_MANTRA: LocalizedText = {
  en: "Dream beyond limits. Learn continuously. Build with purpose. Create technology that matters.",
  ta: "எல்லைகளைத் தாண்டி கனவு காணுங்கள். தொடர்ந்து கற்றுக்கொள்ளுங்கள். நோக்கத்துடன் உருவாக்குங்கள். மாற்றத்தைத் தரும் தொழில்நுட்பத்தைப் படையுங்கள்.",
};

export const LEGACY_MILESTONES: LegacyMilestone[] = [
  {
    id: "hnd",
    label: { en: "HND COMPLETED", ta: "HND நிறைவு" },
    sublabel: { en: "Waiting for Final Results", ta: "இறுதி முடிவுகள் எதிர்பார்ப்பு" },
    status: "active",
  },
  {
    id: "top-up",
    label: { en: "DATA SCIENCE TOP-UP", ta: "DATA SCIENCE TOP-UP" },
    sublabel: { en: "Planned · Feb 2027", ta: "திட்டமிடல் · பிப்ரவரி 2027" },
    status: "planned",
  },
  {
    id: "dubai-masters",
    label: { en: "MASTER'S IN DUBAI", ta: "துபாயில் MASTER'S" },
    sublabel: { en: "International Postgraduate Study", ta: "துபாயில் உயர்கல்வி" },
    status: "aspiration",
  },
  {
    id: "phd",
    label: { en: "PHD", ta: "முனைவர் பட்டம் (PHD)" },
    sublabel: { en: "Doctoral Research Goal", ta: "உச்ச ஆராய்ச்சி இலக்கு" },
    status: "aspiration",
  },
  {
    id: "zynor-tech",
    label: { en: "ZYNOR TECH", ta: "ZYNOR TECH" },
    sublabel: { en: "Global Tech Brand · Dubai HQ", ta: "உலகளாவிய நிறுவனம் · துபாய்" },
    status: "aspiration",
  },
];

export const LEGACY_SECTION = {
  heading: {
    en: "MY DREAM. MY JOURNEY. MY LEGACY.",
    ta: "எனது கனவு. எனது பயணம். எனது மரபு.",
  },
  lead: {
    en: "My goal is not simply to start another software company. It is to create groundbreaking technologies, solve real-world problems, generate employment opportunities, and build ZYNOR TECH into a globally respected technology brand headquartered in Dubai.",
    ta: "எனது இலக்கு வெறுமனே மற்றொரு மென்பொருள் நிறுவனத்தைத் தொடங்குவது அல்ல — புரட்சிகர தொழில்நுட்பங்களை உருவாக்கி, நடைமுறைச் சிக்கல்களைத் தீர்த்து, வேலைவாய்ப்புகளை உருவாக்கி, துபாயைத் தலைமையிடமாகக் கொண்ட ZYNOR TECH நிறுவனத்தை உலகளவில் மதிக்கப்படும் பிராண்டாக வளர்ப்பதாகும்.",
  },
  zynorSignature: {
    en: "ZYNOR TECH — My Dream. My Hard Work. My Future. My Legacy.",
    ta: "ZYNOR TECH — எனது கனவு. எனது உழைப்பு. எனது எதிர்காலம். எனது மரபு.",
  },
  personalStatementP1: {
    en: "I come from a journey of learning, building and believing in possibilities. My dream is to complete my Top-Up, pursue my Master's degree in Dubai, achieve a PhD, establish my own global technology company — ZYNOR TECH — and build a life defined by independence, innovation and meaningful achievements.",
    ta: "கற்றல், உருவாக்கம் மற்றும் சாத்தியங்களில் நம்பிக்கை கொண்ட ஒரு பயணத்திலிருந்து நான் வருகிறேன். Top-Up பட்டத்தை முடித்து, துபாயில் முதுகலைப் பட்டம் (Master's) மற்றும் முனைவர் பட்டம் (PhD) பெற்று, ZYNOR TECH என்ற எனது உலகளாவிய தொழில்நுட்ப நிறுவனத்தை நிறுவி, சுயாதீனம், புதுமை மற்றும் அர்த்தமுள்ள சாதனைகளால் வரையறுக்கப்பட்ட வாழ்க்கையை உருவாக்குவதே எனது கனவு.",
  },
  personalStatementP2: {
    en: "I don't want to simply follow a career. I want to create my own path.",
    ta: "நான் வெறுமனே ஒரு தொழில் பாதையைப் பின்பற்ற விரும்பவில்லை. எனக்கான பாதையை நானே உருவாக்க விரும்பிறேன்.",
  },
  pillars: [
    {
      id: "international-education",
      badge: { en: "01 · Academic Horizon", ta: "01 · கல்விப் பயணம்" },
      title: {
        en: "Top-Up → Master's in Dubai → PhD",
        ta: "Top-Up → துபாயில் Master's → PhD",
      },
      summary: {
        en: "A focused academic climb: progressing from my completed HND into a Data Science Top-Up, moving to Dubai for a Master's degree, and advancing to a PhD.",
        ta: "நிறைவடைந்த HND இலிருந்து Data Science Top-Up, தொடர்ந்து துபாயில் முதுகலைப் பட்டம் (Master's) மற்றும் PhD நோக்கிய திட்டமிட்ட கல்விப் பயணம்.",
      },
      points: [
        { en: "Data Science Top-Up Degree (Planned Feb 2027)", ta: "Data Science Top-Up பட்டம் (பிப்ரவரி 2027)" },
        { en: "Master's Degree in Dubai with global exposure", ta: "துபாயில் முதுகலைப் பட்டம் & சர்வதேச அனுபவம்" },
        { en: "Advancing towards a Doctoral Degree (PhD)", ta: "முனைவர் பட்டம் (PhD) நோக்கிய முன்னேற்றம்" },
        { en: "Building international academic & industry connections", ta: "சர்வதேச கல்வி & தொழில்முறைத் தொடர்புகள்" },
      ],
    },
    {
      id: "zynor-tech-company",
      badge: { en: "02 · ZYNOR TECH Vision", ta: "02 · ZYNOR TECH இலக்கு" },
      title: {
        en: "Global Tech Company · Dubai HQ",
        ta: "உலகளாவிய தொழில்நுட்ப நிறுவனம் · துபாய்",
      },
      summary: {
        en: "Headquartered in Dubai with worldwide ambition — engineering groundbreaking software, AI, cloud, cybersecurity, and SaaS platforms that solve real problems.",
        ta: "துபாயைத் தலைமையிடமாகக் கொண்டு உலகளவில் விரிவடையும் நிறுவனம் — AI, Cloud, Cybersecurity மற்றும் SaaS தீர்வுகள்.",
      },
      points: [
        { en: "Software Engineering, Web & Mobile App Development", ta: "மென்பொருள் பொறியியல், வலை & மொபைல் செயலிகள்" },
        { en: "Artificial Intelligence & Data Science", ta: "செயற்கை நுண்ணறிவு & தரவு அறிவியல்" },
        { en: "Cybersecurity & Cloud Computing", ta: "இணையப் பாதுகாப்பு & மேகக்கணிமை" },
        { en: "SaaS & Future Technologies", ta: "SaaS & எதிர்கால தொழில்நுட்பங்கள்" },
      ],
    },
    {
      id: "personal-success",
      badge: { en: "03 · Impact & Legacy", ta: "03 · தாக்கம் & மரபு" },
      title: {
        en: "Employment, Independence & Lasting Value",
        ta: "வேலைவாய்ப்பு, சுயாதீனம் & நிலைத்த மதிப்பு",
      },
      summary: {
        en: "Success means more than a title: achieving financial independence, supporting my family, generating employment opportunities, and building a respected brand that outlives me.",
        ta: "வெற்றி என்பது பட்டங்களை விட மேலானது: பொருளாதார சுயாதீனம், குடும்ப ஆதரவு, வேலைவாய்ப்புகளை உருவாக்குதல் மற்றும் காலத்தால் நிலைத்திருக்கும் பிராண்ட்.",
      },
      points: [
        { en: "Generate meaningful employment opportunities for talented people", ta: "திறமையாளர்களுக்கு அர்த்தமுள்ள வேலைவாய்ப்புகளை உருவாக்குதல்" },
        { en: "Achieve financial independence and support my family", ta: "பொருளாதார சுயாதீனம் & குடும்பத்திற்கு ஆதரவு" },
        { en: "Solve real-world problems through reliable innovation", ta: "நம்பகமான புதுமை மூலம் நடைமுறைச் சிக்கல்களைத் தீர்த்தல்" },
        { en: "Build a globally respected technology brand", ta: "உலகளவில் மதிக்கப்படும் தொழில்நுட்ப பிராண்டை உருவாக்குதல்" },
      ],
    },
  ],
  futureGoalNotice: {
    en: "Note: All milestones beyond my completed HND represent sincere future ambitions and planned roadmap goals — not claims of already completed degrees or established companies.",
    ta: "குறிப்பு: நிறைவடைந்த HND-க்கு அப்பாற்பட்ட அனைத்து மைல்கற்களும் எதிர்கால இலக்குகளும் திட்டமிட்ட பயணப் படிகளுமே தவிர, ஏற்கனவே நிறைவடைந்த சாதனைகளாகக் காட்டப்படவில்லை.",
  },
};
