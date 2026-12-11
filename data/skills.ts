import type { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming-web",
    title: {
      en: "Programming & Web",
      ta: "நிரலாக்கம் & வலை உருவாக்கம்",
    },
    subtitle: {
      en: "Core engineering languages and web foundations for full-stack and native builds.",
      ta: "முழு-அடுக்கு மற்றும் நேரடி செயலி உருவாக்கத்திற்கான முதன்மை நிரலாக்க மொழிகள்.",
    },
    accent: "cyan",
    skills: [
      { name: "Kotlin", iconKey: "kotlin" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "Python", iconKey: "python" },
      { name: "Java", iconKey: "java" },
      { name: "SQL", iconKey: "sql" },
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      {
        name: "C#",
        iconKey: "csharp",
        tag: { en: "Foundational", ta: "அடிப்படை நிலை" },
      },
    ],
  },
  {
    id: "app-dev-ai",
    title: {
      en: "Application Development & AI",
      ta: "செயலி உருவாக்கம் & செயற்கை நுண்ணறிவு",
    },
    subtitle: {
      en: "Native Android architectures, responsive web engineering, and applied Gemini AI workflows.",
      ta: "Android கட்டமைப்புகள், நவீன வலை செயலிகள் மற்றும் நடைமுறை Gemini AI ஒருங்கிணைப்புகள்.",
    },
    accent: "violet",
    skills: [
      { name: "Android", iconKey: "android" },
      { name: "Jetpack Compose", iconKey: "compose" },
      { name: "CameraX", iconKey: "camerax" },
      { name: "Responsive Web Apps", iconKey: "web" },
      { name: "Gemini AI Integration", iconKey: "gemini" },
      { name: "Testing and Debugging", iconKey: "testing" },
    ],
  },
  {
    id: "database-analytics",
    title: {
      en: "Database & Data Analytics",
      ta: "தரவுத்தளம் & தரவுப் பகுப்பாய்வு",
    },
    subtitle: {
      en: "Structured relational databases, commercial data cleaning, exploratory analysis, and BI reporting.",
      ta: "தரவுத்தள மேலாண்மை, தரவு சுத்திகரிப்பு, பகுப்பாய்வு மற்றும் BI காட்சிப்படுத்தல்.",
    },
    accent: "emerald",
    skills: [
      { name: "MySQL", iconKey: "mysql" },
      { name: "Microsoft SQL Server", iconKey: "mssql" },
      { name: "Data Cleaning", iconKey: "cleaning" },
      { name: "EDA", iconKey: "eda", tag: { en: "Exploratory Analysis", ta: "ஆய்வுப் பகுப்பாய்வு" } },
      { name: "Power BI", iconKey: "powerbi" },
      { name: "Jupyter Notebook", iconKey: "jupyter" },
      {
        name: "Microsoft Excel",
        iconKey: "excel",
        tag: { en: "Advanced", ta: "மேம்பட்ட நிலை" },
      },
    ],
  },
  {
    id: "design-dev-tools",
    title: {
      en: "Design & Developer Tools",
      ta: "வடிவமைப்பு & உருவாக்குநர் கருவிகள்",
    },
    subtitle: {
      en: "Daily workflows for interface prototyping, version control, IDE development, and documentation.",
      ta: "இடைமுக வடிவமைப்பு, பதிப்புக் கட்டுப்பாடு, IDE சூழல் மற்றும் ஆவண உருவாக்கக் கருவிகள்.",
    },
    accent: "cyan",
    skills: [
      { name: "Figma", iconKey: "figma" },
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Android Studio", iconKey: "androidstudio" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "MS Office Suite", iconKey: "msoffice" },
    ],
  },
  {
    id: "it-networking",
    title: {
      en: "IT Systems & Networking",
      ta: "IT அமைப்புகள் & வலையமைப்பு",
    },
    subtitle: {
      en: "Hands-on systems administration, network architecture fundamentals, and hardware diagnostics.",
      ta: "கணினி நிர்வாகம், வலையமைப்பு அடிப்படைகள் மற்றும் வன்பொருள் பிழைத்திருத்தம்.",
    },
    accent: "violet",
    skills: [
      { name: "Windows OS Administration", iconKey: "windows" },
      { name: "LAN/WAN", iconKey: "lanwan" },
      { name: "Wi-Fi", iconKey: "wifi" },
      { name: "TCP/IP", iconKey: "tcpip" },
      { name: "IP Addressing", iconKey: "ip" },
      { name: "Router/Switch Fundamentals", iconKey: "router" },
      { name: "Hardware Troubleshooting", iconKey: "hardware" },
    ],
  },
];
