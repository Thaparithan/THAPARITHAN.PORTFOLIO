import type { LegacyMilestone, LocalizedText, RoadmapStage } from "@/types/portfolio";

export const ZYNOR_ROADMAP_STAGES: RoadmapStage[] = [
  {
    stage: 1,
    code: "01",
    title: { en: "HND in Software Engineering", ta: "மென்பொருள் பொறியியல் HND" },
    status: "current",
    statusLabel: { en: "Completed · Awaiting Results", ta: "நிறைவு · முடிவுகள் எதிர்பார்ப்பு" },
    description: {
      en: "Completed the Pearson UK HND in Software Engineering at ESOFT Metro Campus (waiting for final results) alongside independent software builds under ZYNOR CREATION.",
      ta: "ESOFT Metro Campus-இல் Pearson UK மென்பொருள் பொறியியல் HND பாடநெறியை நிறைவு செய்து (இறுதி முடிவுகள் எதிர்பார்ப்பு), ZYNOR CREATION கீழ் மென்பொருட்களை உருவாக்குதல்.",
    },
    accent: "cyan",
  },
  {
    stage: 2,
    code: "02",
    title: { en: "Data Science Top-Up", ta: "Data Science Top-Up" },
    status: "upcoming",
    statusLabel: { en: "Planned · Feb 2027", ta: "திட்டமிடல் · பிப்ரவரி 2027" },
    description: {
      en: "Planned undergraduate top-up degree focusing on statistical modeling, analytics, and machine learning.",
      ta: "புள்ளியியல், தரவுப் பகுப்பாய்வு மற்றும் இயந்திரக் கற்றலில் கவனம் செலுத்தும் இளங்கலை Top-Up பட்டம்.",
    },
    accent: "violet",
  },
  {
    stage: 3,
    code: "03",
    title: { en: "Master's in Dubai", ta: "துபாயில் முதுகலைப் பட்டம்" },
    status: "vision",
    statusLabel: { en: "Planned · Postgraduate", ta: "திட்டமிடல் · முதுகலை" },
    description: {
      en: "Pursuing postgraduate study and international engineering experience in Dubai.",
      ta: "துபாயில் முதுகலைப் படிப்பு மற்றும் சர்வதேச பொறியியல் அனுபவம் பெறுதல்.",
    },
    accent: "violet",
  },
  {
    stage: 4,
    code: "04",
    title: { en: "PhD & ZYNOR TECH", ta: "PhD & ZYNOR TECH" },
    status: "vision",
    statusLabel: { en: "Long-Term Goal", ta: "நீண்டகால இலக்கு" },
    description: {
      en: "Advancing into doctoral research and eventually establishing ZYNOR TECH in Dubai as a product-driven engineering company.",
      ta: "முனைவர் பட்ட ஆராய்ச்சியைத் தொடர்ந்து துபாயில் ZYNOR TECH நிறுவனத்தை நிறுவுதல்.",
    },
    accent: "emerald",
  },
];

export const LEGACY_MILESTONES: LegacyMilestone[] = [
  {
    id: "hnd",
    label: { en: "HND Completed", ta: "HND நிறைவு" },
    sublabel: { en: "Awaiting final results", ta: "இறுதி முடிவுகள் எதிர்பார்ப்பு" },
    status: "active",
  },
  {
    id: "top-up",
    label: { en: "Data Science Top-Up", ta: "Data Science Top-Up" },
    sublabel: { en: "Expected Feb 2027", ta: "பிப்ரவரி 2027" },
    status: "planned",
  },
  {
    id: "dubai-masters",
    label: { en: "Master's in Dubai", ta: "துபாயில் Master's" },
    sublabel: { en: "Postgraduate study", ta: "முதுகலைப் படிப்பு" },
    status: "aspiration",
  },
  {
    id: "phd",
    label: { en: "PhD", ta: "முனைவர் பட்டம் (PhD)" },
    sublabel: { en: "Doctoral research", ta: "ஆராய்ச்சிப் படிப்பு" },
    status: "aspiration",
  },
  {
    id: "zynor-tech",
    label: { en: "ZYNOR TECH", ta: "ZYNOR TECH" },
    sublabel: { en: "Dubai HQ goal", ta: "துபாய் நிறுவன இலக்கு" },
    status: "aspiration",
  },
];

export const LEGACY_SECTION = {
  heading: {
    en: "Long-Term Direction",
    ta: "நீண்டகால இலக்கு",
  },
  lead: {
    en: "After completing my Data Science Top-Up, my goal is to pursue a Master's degree and PhD abroad (targeting Dubai), deepen my research and engineering experience, and eventually build ZYNOR TECH into an independent product company.",
    ta: "Data Science Top-Up முடித்த பின்னர், துபாயில் முதுகலைப் பட்டம் மற்றும் PhD பயின்று, அனுபவத்தையும் ஆராய்ச்சித் திறனையும் வளர்த்து ZYNOR TECH நிறுவனத்தை நிறுவுவதே எனது நீண்டகால இலக்கு.",
  },
  futureGoalNotice: {
    en: "Post-HND milestones are planned goals.",
    ta: "HND-க்குப் பிந்தைய படிகள் திட்டமிடப்பட்ட இலக்குகள்.",
  } satisfies LocalizedText,
};
