import type { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming-web",
    title: {
      en: "Programming & Full-Stack Web",
      ta: "நிரலாக்கம் & முழு-அடுக்கு வலை உருவாக்கம்",
    },
    subtitle: {
      en: "Verified languages and full-stack frameworks powering ZYNOR products and HND engineering builds.",
      ta: "ZYNOR தயாரிப்புகள் மற்றும் HND பொறியியல் திட்டங்களை இயக்கும் நிரலாக்க மொழிகள் & வலை கட்டமைப்புகள்.",
    },
    accent: "cyan",
    skills: [
      {
        name: "Problem Solving",
        iconKey: "problemsolving",
        tag: { en: "Core Strength", ta: "முதன்மை வலிமை" },
      },
      { name: "Kotlin", iconKey: "kotlin" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "Python", iconKey: "python" },
      { name: "Java", iconKey: "java" },
      { name: "React", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Node.js / Express", iconKey: "nodejs" },
      { name: "PHP", iconKey: "php" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "SQL", iconKey: "sql" },
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      {
        name: "C#",
        iconKey: "csharp",
        tag: { en: "WinForms & OOP", ta: "WinForms & OOP" },
      },
    ],
  },
  {
    id: "app-dev-ai",
    title: {
      en: "Application, Cloud & AI Engineering",
      ta: "செயலி, மேகக்கணிமை & AI பொறியியல்",
    },
    subtitle: {
      en: "Native Android, cross-platform desktop/mobile builds, serverless cloud backends, and applied AI pipelines.",
      ta: "Android, பல-தள செயலிகள், மேகக்கணிமை பின்தளங்கள் மற்றும் நடைமுறை AI பணிப்பாய்வுகள்.",
    },
    accent: "violet",
    skills: [
      { name: "Android", iconKey: "android" },
      { name: "Jetpack Compose", iconKey: "compose" },
      { name: "CameraX", iconKey: "camerax" },
      { name: "Room Database", iconKey: "room" },
      { name: "Gemini AI Integration", iconKey: "gemini" },
      {
        name: "AI-Assisted Development",
        iconKey: "gemini",
        tag: { en: "LLM Workflows", ta: "AI மாதிரி உதவி" },
      },
      { name: "Supabase", iconKey: "supabase" },
      { name: "Firebase (Auth · Firestore · Functions)", iconKey: "firebase" },
      { name: "FastAPI", iconKey: "fastapi" },
      { name: "Electron & Capacitor", iconKey: "electron" },
      { name: "FFmpeg & Media Pipelines", iconKey: "ffmpeg" },
      { name: "Responsive Web Apps", iconKey: "web" },
      { name: "Testing & Vitest", iconKey: "vitest" },
    ],
  },
  {
    id: "database-analytics",
    title: {
      en: "Database, Statistics & Data Analytics",
      ta: "தரவுத்தளம், புள்ளியியல் & தரவுப் பகுப்பாய்வு",
    },
    subtitle: {
      en: "Relational databases, commercial dataset cleaning, Power BI dashboards, and quantitative SPSS research.",
      ta: "தரவுத்தள மேலாண்மை, வணிகத் தரவு சுத்திகரிப்பு, Power BI பலகங்கள் & IBM SPSS ஆராய்ச்சிப் பகுப்பாய்வு.",
    },
    accent: "emerald",
    skills: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "Microsoft SQL Server", iconKey: "mssql" },
      { name: "Power BI", iconKey: "powerbi" },
      { name: "IBM SPSS Statistics", iconKey: "spss" },
      { name: "Data Cleaning", iconKey: "cleaning" },
      { name: "EDA", iconKey: "eda", tag: { en: "Exploratory Analysis", ta: "ஆய்வுப் பகுப்பாய்வு" } },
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
      en: "Design, DevOps & Developer Tools",
      ta: "வடிவமைப்பு, DevOps & உருவாக்குநர் கருவிகள்",
    },
    subtitle: {
      en: "Daily workflows for interface prototyping, version control, containerization, and IDE engineering.",
      ta: "இடைமுக வடிவமைப்பு, பதிப்புக் கட்டுப்பாடு, Docker கொள்கலன் மற்றும் IDE உருவாக்கக் கருவிகள்.",
    },
    accent: "cyan",
    skills: [
      { name: "Figma", iconKey: "figma" },
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Docker", iconKey: "docker" },
      { name: "Android Studio", iconKey: "androidstudio" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "MS Office Suite", iconKey: "msoffice" },
      { name: "Debugging & QA", iconKey: "testing" },
    ],
  },
  {
    id: "it-networking",
    title: {
      en: "IT Systems, Networking & Security",
      ta: "IT அமைப்புகள், வலையமைப்பு & பாதுகாப்பு",
    },
    subtitle: {
      en: "Cisco VLAN simulation, systems administration, network architecture, and application security controls.",
      ta: "Cisco VLAN வலையமைப்பு, கணினி நிர்வாகம், பாதுகாப்புக் கட்டுப்பாடுகள் மற்றும் வன்பொருள் பிழைத்திருத்தம்.",
    },
    accent: "violet",
    skills: [
      { name: "Cisco Packet Tracer (VLAN / Inter-VLAN)", iconKey: "cisco" },
      { name: "Windows OS Administration", iconKey: "windows" },
      { name: "LAN/WAN", iconKey: "lanwan" },
      { name: "Wi-Fi", iconKey: "wifi" },
      { name: "TCP/IP", iconKey: "tcpip" },
      { name: "IP Addressing & Subnetting", iconKey: "ip" },
      { name: "Router/Switch Fundamentals", iconKey: "router" },
      { name: "Hardware Troubleshooting", iconKey: "hardware" },
    ],
  },
];
