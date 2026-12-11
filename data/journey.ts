import type { LegacyMilestone, LocalizedText, RoadmapStage } from "@/types/portfolio";

export const ZYNOR_ROADMAP_STAGES: RoadmapStage[] = [
  {
    stage: 1,
    code: "STAGE 01",
    title: { en: "Foundation", ta: "அடித்தளம்" },
    status: "current",
    statusLabel: { en: "Completed Core Foundation", ta: "முக்கிய அடித்தளம் நிறைவு" },
    description: {
      en: "Develop strong technical foundations through software engineering education — completing all 16 Pearson UK HND modules alongside diplomas and hands-on programming.",
      ta: "மென்பொருள் பொறியியல் கல்வியின் மூலம் வலுவான தொழில்நுட்ப அடித்தளத்தை உருவாக்குதல் — அனைத்து 16 HND பாடத்தொகுதிகளையும் நிறைவு செய்தல்.",
    },
    accent: "cyan",
  },
  {
    stage: 2,
    code: "STAGE 02",
    title: { en: "Creation", ta: "உருவாக்கம்" },
    status: "active",
    statusLabel: { en: "Active Now · ZYNOR CREATION", ta: "தற்போது செயல்பாட்டில் · ZYNOR CREATION" },
    description: {
      en: "Build real-world Android applications, web platforms, AI tools, and practical digital products through ZYNOR CREATION and publish work openly on GitHub.",
      ta: "ZYNOR CREATION மூலம் நடைமுறை Android செயலிகள், வலை தளங்கள், AI கருவிகள் மற்றும் டிஜிட்டல் தயாரிப்புகளை உருவாக்கி GitHub-இல் வெளியிடுதல்.",
    },
    accent: "cyan",
  },
  {
    stage: 3,
    code: "STAGE 03",
    title: { en: "Specialization", ta: "சிறப்பு நிபுணத்துவம்" },
    status: "upcoming",
    statusLabel: { en: "Planned · Starting Feb 2027", ta: "திட்டமிடல் · பிப்ரவரி 2027" },
    description: {
      en: "Advance into Data Science, statistical thinking, analytics, machine learning, and intelligent technology systems through the upcoming Data Science Top-Up.",
      ta: "வரவிருக்கும் Data Science Top-Up மூலம் தரவு அறிவியல், புள்ளியியல் சிந்தனை, இயந்திரக் கற்றல் மற்றும் நுண்ணறிவு தொழில்நுட்பங்களில் நிபுணத்துவம் பெறுதல்.",
    },
    accent: "violet",
  },
  {
    stage: 4,
    code: "STAGE 04",
    title: { en: "Academic Excellence", ta: "கல்வி மேன்மை" },
    status: "vision",
    statusLabel: { en: "Long-Term Academic Goal", ta: "நீண்டகால கல்வி இலக்கு" },
    description: {
      en: "Continue postgraduate education abroad, pursue a Master's degree, and work persistently towards achieving a future PhD.",
      ta: "வெளிநாட்டில் மேற்படிப்பு, முதுகலைப் பட்டம் (Master's) மற்றும் எதிர்காலத்தில் முனைவர் பட்டம் (PhD) பெறுவதை நோக்கி முன்னேறுதல்.",
    },
    accent: "violet",
  },
  {
    stage: 5,
    code: "STAGE 05",
    title: { en: "Entrepreneurship", ta: "தொழில்முனைவு" },
    status: "vision",
    statusLabel: { en: "Future Ambition · Dubai", ta: "எதிர்கால இலக்கு · துபாய்" },
    description: {
      en: "Establish ZYNOR TECH in Dubai — transforming years of software engineering, research, and product creation into a dedicated technology venture.",
      ta: "துபாயில் ZYNOR TECH நிறுவனத்தை நிறுவுதல் — மென்பொருள் பொறியியல், ஆராய்ச்சி மற்றும் தயாரிப்பு அனுபவங்களை ஒரு தொழில்நுட்ப நிறுவனமாக மாற்றுதல்.",
    },
    accent: "emerald",
  },
  {
    stage: 6,
    code: "STAGE 06",
    title: { en: "Global Vision", ta: "உலகளாவிய தொலைநோக்கு" },
    status: "vision",
    statusLabel: { en: "Ultimate Long-Term Vision", ta: "உச்ச நீண்டகால இலக்கு" },
    description: {
      en: "Develop ZYNOR TECH into an internationally recognized technology company creating reliable, meaningful solutions and opportunities for talented people.",
      ta: "ZYNOR TECH நிறுவனத்தை உலகளவில் அங்கீகரிக்கப்பட்ட தொழில்நுட்ப நிறுவனமாக வளர்த்து, பயனுள்ள தயாரிப்புகள் மற்றும் வாய்ப்புகளை உருவாக்குதல்.",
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
    label: { en: "HND COMPLETION", ta: "HND நிறைவு" },
    sublabel: { en: "16/16 Modules Done · Results Awaited", ta: "16/16 பாடத்தொகுதிகள் நிறைவு" },
    status: "active",
  },
  {
    id: "data-science",
    label: { en: "DATA SCIENCE", ta: "தரவு அறிவியல்" },
    sublabel: { en: "Top-Up · Expected Feb 2027", ta: "Top-Up · பிப்ரவரி 2027" },
    status: "planned",
  },
  {
    id: "intl-education",
    label: { en: "INTERNATIONAL EDUCATION", ta: "சர்வதேச உயர்கல்வி" },
    sublabel: { en: "Dubai / Global Exposure Goal", ta: "துபாய் / உலகளாவிய அனுபவம்" },
    status: "aspiration",
  },
  {
    id: "masters",
    label: { en: "MASTER'S DEGREE", ta: "முதுகலைப் பட்டம்" },
    sublabel: { en: "Postgraduate Ambition", ta: "மேற்படிப்பு இலக்கு" },
    status: "aspiration",
  },
  {
    id: "phd",
    label: { en: "PHD", ta: "முனைவர் பட்டம் (PhD)" },
    sublabel: { en: "Ultimate Academic Aspiration", ta: "உச்ச ஆராய்ச்சி இலக்கு" },
    status: "aspiration",
  },
  {
    id: "zynor-tech",
    label: { en: "ZYNOR TECH", ta: "ZYNOR TECH" },
    sublabel: { en: "Future Company in Dubai", ta: "துபாயில் எதிர்கால நிறுவனம்" },
    status: "aspiration",
  },
  {
    id: "global-entrepreneurship",
    label: { en: "GLOBAL ENTREPRENEURSHIP", ta: "உலகளாவிய தொழில்முனைவு" },
    sublabel: { en: "Lasting Impact & Independence", ta: "நிலைத்த தாக்கம் & சுயாதீனம்" },
    status: "aspiration",
  },
];

export const LEGACY_SECTION = {
  heading: {
    en: "MY DREAM. MY JOURNEY. MY LEGACY.",
    ta: "எனது கனவு. எனது பயணம். எனது மரபு.",
  },
  lead: {
    en: "I am not working towards becoming just another software developer. My ambition is to build a meaningful, independent life through international education, deep technical mastery, entrepreneurship, and continuous personal growth.",
    ta: "நான் சாதாரண ஒரு மென்பொருள் உருவாக்குநராக மட்டும் நிற்க விரும்பவில்லை. சர்வதேச உயர்கல்வி, தொழில்நுட்பம், தொழில்முனைவு மற்றும் தொடர்ச்சியான சுயவளர்ச்சி மூலம் அர்த்தமுள்ள வாழ்க்கையை உருவாக்குவதே எனது இலக்கு.",
  },
  personalStatementP1: {
    en: "I come from a journey of learning, building and believing in possibilities. My dream is to pursue higher education internationally, achieve a Master's degree and PhD, establish my own technology company, ZYNOR TECH, and build a life defined by independence, innovation and meaningful achievements.",
    ta: "கற்றல், உருவாக்கம் மற்றும் சாத்தியங்களில் நம்பிக்கை கொண்ட ஒரு பயணத்திலிருந்து நான் வருகிறேன். சர்வதேச அளவில் உயர்கல்வி பயின்று முதுகலைப் பட்டம் மற்றும் முனைவர் பட்டம் (PhD) பெறுவது, எனது சொந்த தொழில்நுட்ப நிறுவனமான ZYNOR TECH-ஐ நிறுவுவது, சுயாதீனம், புதுமை மற்றும் அர்த்தமுள்ள சாதனைகளால் வரையறுக்கப்பட்ட வாழ்க்கையை உருவாக்குவது எனது கனவு.",
  },
  personalStatementP2: {
    en: "I don't want to simply follow a career. I want to create my own path.",
    ta: "நான் வெறுமனே ஒரு தொழில் பாதையைப் பின்பற்ற விரும்பவில்லை. எனக்கான பாதையை நானே உருவாக்க விரும்புகிறேன்.",
  },
  pillars: [
    {
      id: "international-education",
      badge: { en: "01 · Global Horizon", ta: "01 · சர்வதேச இலக்கு" },
      title: {
        en: "International Education & Global Opportunities",
        ta: "சர்வதேச உயர்கல்வி & உலகளாவிய வாய்ப்புகள்",
      },
      summary: {
        en: "One of my biggest dreams is to move to Dubai or another suitable international hub to pursue advanced higher education, gain global perspective, and build an international career.",
        ta: "துபாய் அல்லது பொருத்தமான சர்வதேச நாட்டிற்குச் சென்று உயர்கல்வி பயின்று, உலகளாவிய அனுபவமும் தொழில்முறை தொடர்புகளும் பெறுவது எனது மிகப்பெரிய கனவுகளில் ஒன்றாகும்.",
      },
      points: [
        { en: "Completing my Data Science Top-Up (planned Feb 2027)", ta: "Data Science Top-Up பட்டத்தை நிறைவு செய்தல்" },
        { en: "Pursuing a Master's degree abroad", ta: "வெளிநாட்டில் முதுகலைப் பட்டம் (Master's) பயிலுதல்" },
        { en: "Continuing advanced academic research", ta: "மேம்பட்ட கல்வி ஆராய்ச்சியைத் தொடருதல்" },
        { en: "Ultimately achieving a PhD", ta: "இறுதியாக முனைவர் பட்டம் (PhD) பெறுதல்" },
      ],
    },
    {
      id: "zynor-tech-company",
      badge: { en: "02 · Entrepreneurial Vision", ta: "02 · தொழில்முனைவு இலக்கு" },
      title: {
        en: "Establish ZYNOR TECH in Dubai",
        ta: "துபாயில் ZYNOR TECH நிறுவனம் நிறுவுதல்",
      },
      summary: {
        en: "My ultimate entrepreneurial ambition is to establish ZYNOR TECH in Dubai and grow it into a globally recognized company building meaningful products and creating opportunities for talented people.",
        ta: "துபாயில் ZYNOR TECH நிறுவனத்தை நிறுவி, மதிப்புமிக்க தயாரிப்புகளையும் திறமையாளர்களுக்கான வாய்ப்புகளையும் உருவாக்கும் உலகளாவிய நிறுவனமாக வளர்ப்பதே எனது இலக்கு.",
      },
      points: [
        { en: "Software Engineering & Web/Mobile Systems", ta: "மென்பொருள் பொறியியல் & வலை/மொபைல் அமைப்புகள்" },
        { en: "Artificial Intelligence & Data Science", ta: "செயற்கை நுண்ணறிவு & தரவு அறிவியல்" },
        { en: "Cybersecurity & Cloud Computing", ta: "இணையப் பாதுகாப்பு & மேகக்கணிமை" },
        { en: "Future Technologies & Innovation", ta: "எதிர்கால தொழில்நுட்பங்கள் & புதுமைகள்" },
      ],
    },
    {
      id: "personal-success",
      badge: { en: "03 · Purpose & Independence", ta: "03 · சுயாதீனம் & நோக்கம்" },
      title: {
        en: "Financial Independence & Meaningful Legacy",
        ta: "பொருளாதார சுயாதீனம் & அர்த்தமுள்ள மரபு",
      },
      summary: {
        en: "My definition of success goes beyond titles — it is rooted in independence, supporting my family, creating lasting value, and building something that endures beyond an individual career.",
        ta: "வெற்றி என்பது பட்டங்களுக்கு அப்பாற்பட்டது — பொருளாதார சுயாதீனம், குடும்பத்திற்கு ஆதரவு, மதிப்புமிக்க தயாரிப்புகள் மற்றும் காலத்தால் நிலைத்திருக்கும் பங்களிப்பை உருவாக்குவதே எனது இலக்கு.",
      },
      points: [
        { en: "Achieve financial independence and a stable, purposeful life", ta: "பொருளாதார சுயாதீனம் & நிலையான வாழ்க்கை" },
        { en: "Support my family and uplift people around me", ta: "குடும்பத்திற்கு ஆதரவளித்தல்" },
        { en: "Create valuable products as a respected technology entrepreneur", ta: "மதிப்புமிக்க தயாரிப்புகளை உருவாக்கும் தொழில்முனைவோர்" },
        { en: "Build a lasting legacy beyond an individual career", ta: "தனிநபர் வாழ்க்கைக்கு அப்பாற்பட்ட நிலைத்த மரபு" },
      ],
    },
  ],
  futureGoalNotice: {
    en: "Note: All milestones beyond my completed HND modules represent sincere future ambitions and planned roadmap goals — not claims of already completed qualifications or established companies.",
    ta: "குறிப்பு: நிறைவடைந்த HND பாடத்தொகுதிகளுக்கு அப்பாற்பட்ட அனைத்து மைல்கற்களும் எதிர்கால இலக்குகளும் திட்டமிட்ட பயணப் படிகளுமே தவிர, ஏற்கனவே நிறைவடைந்த சாதனைகளாகக் காட்டப்படவில்லை.",
  },
};
