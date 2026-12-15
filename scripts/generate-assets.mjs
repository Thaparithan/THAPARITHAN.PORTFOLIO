import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, "public", "assets");
const PROJECTS_DIR = path.join(ROOT, "public", "projects");

fs.mkdirSync(ASSETS_DIR, { recursive: true });
fs.mkdirSync(PROJECTS_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function generateProfileImage() {
  const svg = `
  <svg width="900" height="1100" viewBox="0 0 900 1100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#050814"/>
        <stop offset="50%" stop-color="#0B132B"/>
        <stop offset="100%" stop-color="#090D24"/>
      </linearGradient>
      <radialGradient id="glowCyan" cx="25%" cy="22%" r="55%">
        <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#00E5FF" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glowViolet" cx="80%" cy="76%" r="55%">
        <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#00E5FF"/>
        <stop offset="55%" stop-color="#7C3AED"/>
        <stop offset="100%" stop-color="#10B981"/>
      </linearGradient>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      </pattern>
    </defs>

    <rect width="900" height="1100" fill="url(#bg)"/>
    <rect width="900" height="1100" fill="url(#grid)"/>
    <rect width="900" height="1100" fill="url(#glowCyan)"/>
    <rect width="900" height="1100" fill="url(#glowViolet)"/>

    <!-- Architectural frame -->
    <rect x="44" y="44" width="812" height="1012" rx="32" fill="rgba(15,23,42,0.42)" stroke="rgba(255,255,255,0.10)" stroke-width="1.5"/>

    <!-- Top status strip -->
    <circle cx="96" cy="96" r="6" fill="#10B981"/>
    <text x="116" y="101" fill="#94A3B8" font-family="Consolas, monospace" font-size="16" letter-spacing="3">ZYNOR CREATION // IDENTITY PROFILE</text>

    <!-- Geometric orbital emblem -->
    <g transform="translate(450, 445)">
      <circle r="228" fill="none" stroke="rgba(0,229,255,0.16)" stroke-width="1.5" stroke-dasharray="8 8"/>
      <circle r="190" fill="rgba(15,23,42,0.72)" stroke="url(#ring)" stroke-width="3"/>
      <polygon points="0,-148 128,-74 128,74 0,148 -128,74 -128,-74" fill="rgba(0,229,255,0.05)" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
      <polygon points="0,-108 94,-54 94,54 0,108 -94,54 -94,-54" fill="rgba(124,58,237,0.08)" stroke="rgba(0,229,255,0.35)" stroke-width="1.2"/>

      <!-- Orbiting glowing nodes -->
      <circle cx="190" cy="0" r="8" fill="#00E5FF"/>
      <circle cx="-134" cy="-134" r="7" fill="#7C3AED"/>
      <circle cx="110" cy="155" r="7" fill="#10B981"/>

      <!-- Monogram -->
      <text x="0" y="28" text-anchor="middle" fill="#F8FAFC" font-family="Segoe UI, Arial, sans-serif" font-size="112" font-weight="800" letter-spacing="-4">TT.</text>
      <text x="0" y="68" text-anchor="middle" fill="#00E5FF" font-family="Consolas, monospace" font-size="18" letter-spacing="5">Z-SERIES BUILDER</text>
    </g>

    <!-- Bottom editorial identity plate -->
    <line x1="96" y1="760" x2="804" y2="760" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>
    <text x="450" y="828" text-anchor="middle" fill="#F8FAFC" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="700" letter-spacing="2">THANGAVEL THAPARITHAN</text>
    <text x="450" y="870" text-anchor="middle" fill="#94A3B8" font-family="Segoe UI, Arial, sans-serif" font-size="21">Software Engineering · Android · Web · AI</text>
    <text x="450" y="914" text-anchor="middle" fill="#00E5FF" font-family="Consolas, monospace" font-size="16" letter-spacing="2">BATTICALOA, SRI LANKA</text>

    <rect x="215" y="962" width="470" height="44" rx="22" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
    <text x="450" y="990" text-anchor="middle" fill="#94A3B8" font-family="Consolas, monospace" font-size="14">Replace public/assets/profile.jpg with your portrait</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .jpeg({ quality: 92 })
    .toFile(path.join(ASSETS_DIR, "profile.jpg"));
}

const PROJECT_VISUALS = [
  {
    file: "z-editz.png",
    badge: "FEATURED · Z-SERIES · AI VIDEO EDITOR",
    title: "Z-editz",
    subtitle: "Offline-First AI Non-Linear Video Editor",
    tags: ["TypeScript", "Gemini AI", "Multi-Track Timeline", "Compositing"],
    accent1: "#00E5FF",
    accent2: "#7C3AED",
    variant: "timeline",
  },
  {
    file: "z-scan.png",
    badge: "ANDROID · KOTLIN · CAMERAX",
    title: "Z Scan: PDF Maker",
    subtitle: "Offline Android Document Scanner & Multi-Page PDF Creator",
    tags: ["Kotlin", "Jetpack Compose", "CameraX", "Offline PDF"],
    accent1: "#10B981",
    accent2: "#00E5FF",
    variant: "mobile",
  },
  {
    file: "zview.png",
    badge: "ANDROID + COMPANION WEB PORTAL",
    title: "ZView",
    subtitle: "Document Scanner & PDF Workflow with Feedback Portal",
    tags: ["Kotlin", "Android", "PDF Workflow", "Feedback Portal"],
    accent1: "#7C3AED",
    accent2: "#00E5FF",
    variant: "mobile",
  },
  {
    file: "z-exam.png",
    badge: "EDUCATION PORTAL · Z-SERIES",
    title: "Z-EXAM",
    subtitle: "Examination Paper Management Portal",
    tags: ["Web Portal", "Exam Papers", "Structured Search"],
    accent1: "#00E5FF",
    accent2: "#10B981",
    variant: "dashboard",
  },
  {
    file: "zynor-humanize.png",
    badge: "WEB APPLICATION · ZYNOR CREATION",
    title: "ZYNOR-humanize",
    subtitle: "Focused JavaScript Text Workflow Web Application",
    tags: ["JavaScript", "HTML5", "CSS3", "Web Utility"],
    accent1: "#7C3AED",
    accent2: "#10B981",
    variant: "editor",
  },
  {
    file: "z-cliping.png",
    badge: "PYTHON UTILITY · Z-SERIES",
    title: "Z-CLIPING",
    subtitle: "Python-Based Automation & Utility Tool",
    tags: ["Python", "CLI / Scripting", "Workflow Utility"],
    accent1: "#10B981",
    accent2: "#7C3AED",
    variant: "terminal",
  },
  {
    file: "scholar-desk.png",
    badge: "COLLABORATIVE PLATFORM · CO-MANAGED WITH A FRIEND",
    title: "Scholar Desk",
    subtitle: "Academic Support & Digital Services Platform",
    tags: ["scholar-desk-alpha.vercel.app", "Academic Support", "Digital Services"],
    accent1: "#00E5FF",
    accent2: "#7C3AED",
    variant: "dashboard",
  },
  {
    file: "thurai-hardware.png",
    badge: "DATA & ANALYTICS · COMMERCIAL STUDY",
    title: "Thurai Hardware",
    subtitle: "Commercial Data Cleaning, EDA & Analytical Insights",
    tags: ["Data Cleaning", "EDA", "Power BI", "Excel"],
    accent1: "#10B981",
    accent2: "#00E5FF",
    variant: "analytics",
  },
  {
    file: "foodhub.png",
    badge: "ACADEMIC PROJECT · SOFTWARE ENGINEERING",
    title: "FoodHub Delivery System",
    subtitle: "Order Coordination & Delivery Management System",
    tags: ["Software Engineering", "SQL", "System Design"],
    accent1: "#00E5FF",
    accent2: "#7C3AED",
    variant: "dashboard",
  },
  {
    file: "kick-judo.png",
    badge: "ACADEMIC PROJECT · OOP & LOGIC",
    title: "KICK Judo Management",
    subtitle: "Athlete Records, Training Plans & Fee Calculation System",
    tags: ["Programming", "OOP", "Validation"],
    accent1: "#7C3AED",
    accent2: "#00E5FF",
    variant: "editor",
  },
  {
    file: "velvet-for-vogue.png",
    badge: "ACADEMIC PROJECT · WEB ENGINEERING",
    title: "Velvet for Vogue",
    subtitle: "Fashion Retail Storefront Web Application",
    tags: ["HTML5", "CSS3", "JavaScript", "SQL"],
    accent1: "#7C3AED",
    accent2: "#10B981",
    variant: "dashboard",
  },
  {
    file: "enomy-finance.png",
    badge: "ACADEMIC PROJECT · FINANCIAL SYSTEMS",
    title: "Enomy Finance",
    subtitle: "Financial Advisory, Conversion & Record Architecture",
    tags: ["Web Engineering", "Database Modeling", "Security"],
    accent1: "#10B981",
    accent2: "#00E5FF",
    variant: "analytics",
  },
  {
    file: "fresh-grocers.png",
    badge: "ACADEMIC PROJECT · RETAIL SYSTEM",
    title: "Fresh Grocers",
    subtitle: "Grocery Inventory & Ordering Web System",
    tags: ["Web Development", "Relational DB", "UI Design"],
    accent1: "#10B981",
    accent2: "#7C3AED",
    variant: "dashboard",
  },
  {
    file: "daraz-research.png",
    badge: "DATA & RESEARCH · E-COMMERCE STUDY",
    title: "Daraz Sri Lanka Research",
    subtitle: "E-Commerce Platform Research & Analytical Study",
    tags: ["Research", "Data Analysis", "Sri Lanka E-Commerce"],
    accent1: "#00E5FF",
    accent2: "#10B981",
    variant: "analytics",
  },
  {
    file: "github-default.png",
    badge: "GITHUB REPOSITORY · LIVE SYNC",
    title: "ZYNOR Open Source",
    subtitle: "Public Repository by Thangavel Thaparithan",
    tags: ["GitHub", "ZYNOR CREATION", "Software Engineering"],
    accent1: "#00E5FF",
    accent2: "#7C3AED",
    variant: "terminal",
  },
];

function renderMockSchematic(variant, accent1, accent2) {
  if (variant === "timeline") {
    return `
      <!-- Non-linear video editor schematic -->
      <rect x="640" y="130" width="490" height="275" rx="16" fill="#080E20" stroke="rgba(255,255,255,0.12)"/>
      <rect x="662" y="154" width="446" height="196" rx="10" fill="#050814" stroke="${accent1}" stroke-opacity="0.35"/>
      <polygon points="865,224 865,280 912,252" fill="${accent1}" fill-opacity="0.85"/>
      <circle cx="882" cy="252" r="46" fill="none" stroke="${accent1}" stroke-opacity="0.35" stroke-width="2"/>
      <rect x="662" y="366" width="140" height="14" rx="7" fill="${accent2}" fill-opacity="0.45"/>
      <rect x="816" y="366" width="90" height="14" rx="7" fill="rgba(255,255,255,0.12)"/>
      <!-- Multi-track timeline -->
      <rect x="640" y="428" width="490" height="218" rx="16" fill="#080E20" stroke="rgba(255,255,255,0.12)"/>
      <line x1="664" y1="464" x2="1106" y2="464" stroke="rgba(255,255,255,0.08)"/>
      <rect x="664" y="482" width="180" height="32" rx="6" fill="${accent1}" fill-opacity="0.28" stroke="${accent1}"/>
      <rect x="854" y="482" width="230" height="32" rx="6" fill="${accent2}" fill-opacity="0.28" stroke="${accent2}"/>
      <rect x="706" y="530" width="248" height="32" rx="6" fill="${accent2}" fill-opacity="0.24" stroke="${accent2}"/>
      <rect x="664" y="578" width="380" height="30" rx="6" fill="#10B981" fill-opacity="0.22" stroke="#10B981"/>
      <!-- Playhead -->
      <line x1="818" y1="448" x2="818" y2="626" stroke="#00E5FF" stroke-width="2.5"/>
      <polygon points="810,444 826,444 818,456" fill="#00E5FF"/>
    `;
  }
  if (variant === "mobile") {
    return `
      <!-- Dual Android handset frames -->
      <rect x="688" y="128" width="215" height="440" rx="30" fill="#080E20" stroke="${accent1}" stroke-width="2" stroke-opacity="0.65"/>
      <rect x="706" y="158" width="179" height="340" rx="16" fill="#050814" stroke="rgba(255,255,255,0.08)"/>
      <!-- Document scan frame corners -->
      <path d="M734 218 L734 196 L756 196" fill="none" stroke="${accent1}" stroke-width="3"/>
      <path d="M857 218 L857 196 L835 196" fill="none" stroke="${accent1}" stroke-width="3"/>
      <path d="M734 398 L734 420 L756 420" fill="none" stroke="${accent1}" stroke-width="3"/>
      <path d="M857 398 L857 420 L835 420" fill="none" stroke="${accent1}" stroke-width="3"/>
      <rect x="748" y="238" width="95" height="10" rx="5" fill="rgba(255,255,255,0.2)"/>
      <rect x="748" y="264" width="76" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
      <rect x="748" y="286" width="88" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
      <line x1="726" y1="322" x2="865" y2="322" stroke="${accent1}" stroke-width="2" stroke-opacity="0.8"/>
      <circle cx="795" cy="532" r="18" fill="${accent1}" fill-opacity="0.22" stroke="${accent1}" stroke-width="2"/>
      <!-- Secondary PDF Stack card -->
      <rect x="932" y="210" width="194" height="284" rx="22" fill="#0B132B" stroke="rgba(255,255,255,0.12)"/>
      <rect x="954" y="240" width="150" height="58" rx="10" fill="${accent2}" fill-opacity="0.18" stroke="${accent2}" stroke-opacity="0.5"/>
      <rect x="954" y="314" width="150" height="58" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
      <rect x="954" y="388" width="150" height="58" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
    `;
  }
  if (variant === "analytics") {
    return `
      <!-- Data analytics & BI schematic -->
      <rect x="642" y="140" width="486" height="495" rx="20" fill="#080E20" stroke="rgba(255,255,255,0.12)"/>
      <rect x="668" y="170" width="136" height="88" rx="12" fill="rgba(255,255,255,0.04)" stroke="${accent1}" stroke-opacity="0.4"/>
      <rect x="818" y="170" width="136" height="88" rx="12" fill="rgba(255,255,255,0.04)" stroke="${accent2}" stroke-opacity="0.4"/>
      <rect x="968" y="170" width="136" height="88" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)"/>
      <!-- Bars -->
      <rect x="684" y="458" width="42" height="122" rx="6" fill="${accent1}" fill-opacity="0.35" stroke="${accent1}"/>
      <rect x="748" y="410" width="42" height="170" rx="6" fill="${accent1}" fill-opacity="0.55" stroke="${accent1}"/>
      <rect x="812" y="370" width="42" height="210" rx="6" fill="${accent2}" fill-opacity="0.55" stroke="${accent2}"/>
      <rect x="876" y="428" width="42" height="152" rx="6" fill="${accent1}" fill-opacity="0.45" stroke="${accent1}"/>
      <rect x="940" y="330" width="42" height="250" rx="6" fill="${accent1}" fill-opacity="0.7" stroke="${accent1}"/>
      <rect x="1004" y="352" width="42" height="228" rx="6" fill="${accent2}" fill-opacity="0.65" stroke="${accent2}"/>
      <!-- Trend line -->
      <polyline points="705,436 769,388 833,348 897,396 961,304 1025,326" fill="none" stroke="#F8FAFC" stroke-width="2.5" stroke-dasharray="6 4" opacity="0.7"/>
    `;
  }
  if (variant === "terminal") {
    return `
      <!-- Clean developer terminal schematic -->
      <rect x="642" y="156" width="486" height="456" rx="20" fill="#070B19" stroke="rgba(255,255,255,0.14)"/>
      <circle cx="674" cy="188" r="6" fill="#EF4444" opacity="0.8"/>
      <circle cx="696" cy="188" r="6" fill="#F59E0B" opacity="0.8"/>
      <circle cx="718" cy="188" r="6" fill="#10B981" opacity="0.8"/>
      <line x1="642" y1="216" x2="1128" y2="216" stroke="rgba(255,255,255,0.08)"/>
      <rect x="674" y="250" width="180" height="12" rx="6" fill="${accent1}" opacity="0.85"/>
      <rect x="674" y="284" width="320" height="10" rx="5" fill="rgba(255,255,255,0.18)"/>
      <rect x="674" y="312" width="270" height="10" rx="5" fill="rgba(255,255,255,0.12)"/>
      <rect x="674" y="354" width="210" height="12" rx="6" fill="${accent2}" opacity="0.8"/>
      <rect x="674" y="388" width="356" height="10" rx="5" fill="rgba(255,255,255,0.16)"/>
      <rect x="674" y="416" width="290" height="10" rx="5" fill="rgba(255,255,255,0.12)"/>
      <rect x="674" y="458" width="160" height="12" rx="6" fill="#10B981" opacity="0.85"/>
      <rect x="674" y="492" width="380" height="72" rx="12" fill="rgba(0,229,255,0.06)" stroke="${accent1}" stroke-opacity="0.35"/>
    `;
  }
  return `
    <!-- Structured web platform schematic -->
    <rect x="642" y="146" width="486" height="476" rx="20" fill="#080E20" stroke="rgba(255,255,255,0.13)"/>
    <rect x="668" y="176" width="434" height="48" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)"/>
    <circle cx="696" cy="200" r="8" fill="${accent1}"/>
    <rect x="720" y="194" width="130" height="12" rx="6" fill="rgba(255,255,255,0.22)"/>
    <rect x="982" y="188" width="96" height="24" rx="12" fill="${accent1}" fill-opacity="0.25" stroke="${accent1}"/>
    <rect x="668" y="248" width="208" height="162" rx="14" fill="${accent1}" fill-opacity="0.09" stroke="${accent1}" stroke-opacity="0.45"/>
    <rect x="894" y="248" width="208" height="162" rx="14" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-opacity="0.45"/>
    <rect x="668" y="432" width="434" height="156" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.10)"/>
    <rect x="694" y="464" width="220" height="14" rx="7" fill="rgba(255,255,255,0.24)"/>
    <rect x="694" y="496" width="350" height="10" rx="5" fill="rgba(255,255,255,0.12)"/>
    <rect x="694" y="522" width="300" height="10" rx="5" fill="rgba(255,255,255,0.10)"/>
  `;
}

async function generateProjectVisuals() {
  for (const item of PROJECT_VISUALS) {
    const pills = item.tags
      .slice(0, 4)
      .map((tag, i) => {
        const x = 76 + (i % 2) * 244;
        const y = 472 + Math.floor(i / 2) * 52;
        return `
          <rect x="${x}" y="${y}" width="228" height="38" rx="19" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)"/>
          <text x="${x + 18}" y="${y + 24}" fill="#E2E8F0" font-family="Consolas, monospace" font-size="14">${esc(tag)}</text>
        `;
      })
      .join("");

    const svg = `
    <svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#050814"/>
          <stop offset="55%" stop-color="#0B1228"/>
          <stop offset="100%" stop-color="#060A18"/>
        </linearGradient>
        <radialGradient id="g1" cx="18%" cy="20%" r="55%">
          <stop offset="0%" stop-color="${item.accent1}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${item.accent1}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="g2" cx="84%" cy="80%" r="55%">
          <stop offset="0%" stop-color="${item.accent2}" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="${item.accent2}" stop-opacity="0"/>
        </radialGradient>
        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.035)" stroke-width="1"/>
        </pattern>
      </defs>

      <rect width="1200" height="750" fill="url(#bg)"/>
      <rect width="1200" height="750" fill="url(#grid)"/>
      <rect width="1200" height="750" fill="url(#g1)"/>
      <rect width="1200" height="750" fill="url(#g2)"/>

      <rect x="36" y="36" width="1128" height="678" rx="28" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1.5"/>

      <!-- Left editorial title block -->
      <rect x="76" y="136" width="490" height="36" rx="18" fill="${item.accent1}" fill-opacity="0.12" stroke="${item.accent1}" stroke-opacity="0.4"/>
      <text x="98" y="160" fill="${item.accent1}" font-family="Consolas, monospace" font-size="14" font-weight="700" letter-spacing="1.8">${esc(item.badge)}</text>

      <text x="76" y="256" fill="#F8FAFC" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="800" letter-spacing="-1">${esc(item.title)}</text>
      <text x="76" y="314" fill="#94A3B8" font-family="Segoe UI, Arial, sans-serif" font-size="24">${esc(item.subtitle.slice(0, 44))}</text>
      ${
        item.subtitle.length > 44
          ? `<text x="76" y="348" fill="#94A3B8" font-family="Segoe UI, Arial, sans-serif" font-size="24">${esc(item.subtitle.slice(44))}</text>`
          : ""
      }

      <line x1="76" y1="416" x2="540" y2="416" stroke="rgba(255,255,255,0.10)"/>
      <text x="76" y="448" fill="#64748B" font-family="Consolas, monospace" font-size="13" letter-spacing="2">ARCHITECTURE &amp; CORE STACK</text>
      ${pills}

      <text x="76" y="668" fill="#64748B" font-family="Consolas, monospace" font-size="14" letter-spacing="2">T. THAPARITHAN · ZYNOR CREATION</text>

      ${renderMockSchematic(item.variant, item.accent1, item.accent2)}
    </svg>`;

    await sharp(Buffer.from(svg))
      .png({ compressionLevel: 9 })
      .toFile(path.join(PROJECTS_DIR, item.file));
  }
}

async function generateVerifiedCvPdf() {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Thangavel Thaparithan — Curriculum Vitae");
  pdfDoc.setAuthor("Thangavel Thaparithan");
  pdfDoc.setSubject("Software Engineering Graduate-Level HND Candidate | Full-Stack Web, Android & AI Tool Developer");

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 46;
  const maxWidth = pageWidth - margin * 2;

  const darkNavy = rgb(0.03, 0.06, 0.14);
  const slateText = rgb(0.18, 0.24, 0.34);
  const mutedText = rgb(0.38, 0.45, 0.55);
  const cyanAccent = rgb(0.0, 0.56, 0.68);
  const borderGray = rgb(0.84, 0.87, 0.91);

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - 48;

  function ensureSpace(needed = 48) {
    if (y - needed < 54) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - 50;
    }
  }

  function drawWrapped(text, size, font, color, indent = 0, lineGap = 4) {
    const words = text.split(/\s+/);
    let line = "";
    const widthLimit = maxWidth - indent;
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) > widthLimit && line) {
        ensureSpace(size + lineGap + 4);
        page.drawText(line, { x: margin + indent, y, size, font, color });
        y -= size + lineGap;
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) {
      ensureSpace(size + lineGap + 4);
      page.drawText(line, { x: margin + indent, y, size, font, color });
      y -= size + lineGap;
    }
  }

  function sectionHeader(title) {
    ensureSpace(38);
    y -= 8;
    page.drawText(title.toUpperCase(), {
      x: margin,
      y,
      size: 10.5,
      font: fontBold,
      color: cyanAccent,
    });
    y -= 6;
    page.drawLine({
      start: { x: margin, y },
      end: { x: pageWidth - margin, y },
      thickness: 0.9,
      color: borderGray,
    });
    y -= 14;
  }

  // Header Banner
  page.drawRectangle({
    x: 0,
    y: pageHeight - 122,
    width: pageWidth,
    height: 122,
    color: darkNavy,
  });

  page.drawText("THANGAVEL THAPARITHAN", {
    x: margin,
    y: pageHeight - 48,
    size: 21,
    font: fontBold,
    color: rgb(0.97, 0.98, 1),
  });

  page.drawText(
    "Software Engineering Graduate-Level HND Candidate | Full-Stack Web, Android & AI Tool Developer",
    {
      x: margin,
      y: pageHeight - 68,
      size: 9.8,
      font: fontBold,
      color: rgb(0.0, 0.9, 1.0),
    }
  );

  page.drawText(
    "Batticaloa, Sri Lanka  |  thaparithan29@gmail.com  |  +94 76 200 0458  |  github.com/Thaparithan",
    {
      x: margin,
      y: pageHeight - 88,
      size: 8.8,
      font: fontRegular,
      color: rgb(0.75, 0.82, 0.9),
    }
  );

  page.drawText(
    "Identity: Zynor (ZYNOR CREATION)  |  Languages: Tamil (Native), English (Good Working Proficiency)",
    {
      x: margin,
      y: pageHeight - 104,
      size: 8.5,
      font: fontRegular,
      color: rgb(0.62, 0.7, 0.82),
    }
  );

  y = pageHeight - 144;

  // Profile
  sectionHeader("Professional Profile");
  drawWrapped(
    "Aspiring software engineer and independent technology builder (Zynor) passionate about developing practical software solutions across Android, web development, AI-powered applications, and data-driven technologies. Through ZYNOR CREATION, I build applications and digital products published openly on GitHub, while working step by step towards a Data Science Top-Up, Master's in Dubai, PhD, and ZYNOR TECH.",
    9.5,
    fontRegular,
    slateText
  );

  // Education
  sectionHeader("Education & Academic Pathway");
  const eduEntries = [
    [
      "HND in Software Engineering — ESOFT Metro Campus (Awarding Body: Pearson UK)",
      "HND Completed — Waiting for Final Results.",
    ],
    [
      "Planned Academic Pathway: Data Science Top-Up (Expected Feb 2027) -> Master's in Dubai -> PhD -> ZYNOR TECH",
      "Focusing on Data Science, Data Analytics, Statistical Thinking, Machine Learning, and Intelligent Technology Systems.",
    ],
    [
      "Diploma in ICT & Diploma in English — IDM Achievers International Campus",
      "Dec 2024 – May 2025",
    ],
    [
      "Advanced Certificate in Java Programming & Web-Based Application Developer — Ministry of Education (ITDLH)",
      "2024",
    ],
    [
      "G.C.E. A/L (Mathematics Stream, 2023/2024) & G.C.E. O/L (2020/2021 — 3A, 5B, 1C)",
      "BT/Shivananda National School, Batticaloa",
    ],
  ];

  for (const [heading, sub] of eduEntries) {
    drawWrapped(heading, 9.5, fontBold, darkNavy, 0, 2);
    drawWrapped(sub, 8.8, fontRegular, mutedText, 8, 6);
  }

  // Skills
  sectionHeader("Technical Skills");
  const skillLines = [
    "Programming & Web: Kotlin, TypeScript, JavaScript, Python, Java, SQL, HTML5, CSS3, C# (Foundational)",
    "Application Dev & AI: Android, Jetpack Compose, CameraX, Responsive Web Apps, Gemini AI Integration, Testing & Debugging",
    "Database & Analytics: MySQL, Microsoft SQL Server, Data Cleaning, EDA, Power BI, Jupyter Notebook, Microsoft Excel (Advanced)",
    "Design & Dev Tools: Figma, Git, GitHub, Android Studio, VS Code, MS Office Suite",
    "IT Systems & Networking: Windows OS Administration, LAN/WAN, Wi-Fi, TCP/IP, IP Addressing, Router/Switch Fundamentals, Hardware Troubleshooting",
  ];
  for (const s of skillLines) {
    drawWrapped(`• ${s}`, 9.0, fontRegular, slateText, 4, 4);
  }

  // Key Projects (Z-EXAM, Z Scan, Scholar Desk first)
  sectionHeader("Selected Software & Data Projects (ZYNOR CREATION & Academic)");
  const projectLines = [
    ["Z-EXAM (Featured)", "Examination Paper Management Portal — structured academic past-paper organization. github.com/Thaparithan/Z-EXAM"],
    ["Z Scan: PDF Maker (Featured)", "Offline Android document scanner and multi-page PDF creator — Kotlin, Jetpack Compose, CameraX. github.com/Thaparithan/z-scan-pdf-maker"],
    ["Scholar Desk (Featured · Collaborative)", "Academic & digital services platform developed and co-managed with a friend — scholar-desk-alpha.vercel.app"],
    ["Z-editz", "Offline-First AI Non-Linear Video Editor — TypeScript, Gemini AI, Multi-Track Timeline, Real-Time Compositing, Audio Mixing, Video Export. github.com/Thaparithan/Z-editz"],
    ["ZView, ZYNOR-humanize & Z-CLIPING", "Android PDF workflow app with companion feedback portal (ZView), JavaScript web app (ZYNOR-humanize), and Python utility tool (Z-CLIPING) on GitHub."],
    ["Data & Academic Systems", "Thurai Hardware Commercial Data Cleaning & Analysis, Daraz Sri Lanka Research, FoodHub Delivery Management System, KICK Judo Management System, Velvet for Vogue, Enomy Finance, Fresh Grocers."],
  ];
  for (const [title, desc] of projectLines) {
    drawWrapped(`${title}: ${desc}`, 8.9, fontRegular, slateText, 4, 4);
  }

  // Experience & Teaching
  sectionHeader("Experience, Teaching & Direct Channels");
  const expLines = [
    ["ICT Instructor & Technical Tutor (Independent | Feb 2024 – Present)", "Independent tutoring in ICT (Grade 6–A/L), Mathematics (Grade 6–11), State University & Open University ICT, and Tamil-medium ICT for international learners — studying each student's full notes thoroughly and teaching in a style tailored to them. Teaching WhatsApp: 0762000458 | Emails: thaparithan2004r@gmail.com, thaparithan29@gmail.com."],
    ["Freelance Web Developer, Document & Visual Content Creator (Independent / Fiverr | Mar 2023 – Present)", "Responsive websites, AI-assisted projects, logos, posters, presentations, MS Word/Excel/PowerPoint formatting, and ethical academic support. Freelance WhatsApp: 0759596420 | Email: zynor.tta29@gmail.com."],
    ["Amazon KDP — Independent Publishing (Author: zynor kids)", "Independent digital publishing exploration creating children's educational books, activity workbooks, interiors, and covers."],
  ];
  for (const [title, desc] of expLines) {
    drawWrapped(title, 9.2, fontBold, darkNavy, 0, 2);
    drawWrapped(desc, 8.8, fontRegular, slateText, 8, 5);
  }

  // Leadership & Achievements
  sectionHeader("Leadership & Achievements");
  const awards = [
    "Vice Secretary — Student Council, IDM Achievers International Campus",
    "School Prefect — BT/Shivananda National School, Batticaloa",
    "2nd Place — IT Quiz Competition, ICBT Campus (May 2023)",
    "Web Application Development Achievement — Ministry of Education (Nov 2023)",
    "3rd Place — National Level Music Competition (2021)",
  ];
  for (const a of awards) {
    drawWrapped(`• ${a}`, 9.0, fontRegular, slateText, 4, 3);
  }

  // Footer note on all pages
  const pages = pdfDoc.getPages();
  pages.forEach((p, idx) => {
    p.drawText(
      `Thangavel Thaparithan — Verified Portfolio CV  |  thaparithan.com  |  Page ${idx + 1} of ${pages.length}`,
      {
        x: margin,
        y: 24,
        size: 7.8,
        font: fontRegular,
        color: mutedText,
      }
    );
  });

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(path.join(ASSETS_DIR, "Thangavel-Thaparithan-CV.pdf"), pdfBytes);
}

async function generateDubaiVisionImage() {
  const svg = `
  <svg width="1600" height="900" viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#040712"/>
        <stop offset="52%" stop-color="#091028"/>
        <stop offset="78%" stop-color="#13193A"/>
        <stop offset="100%" stop-color="#050814"/>
      </linearGradient>
      <radialGradient id="horizonGlow" cx="56%" cy="72%" r="52%">
        <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.22"/>
        <stop offset="35%" stop-color="#7C3AED" stop-opacity="0.26"/>
        <stop offset="70%" stop-color="#00E5FF" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#050814" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="cyanAura" cx="22%" cy="32%" r="42%">
        <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#00E5FF" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="towerGlass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E293B" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#060A18" stop-opacity="0.98"/>
      </linearGradient>
      <linearGradient id="spireLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#00E5FF"/>
        <stop offset="45%" stop-color="#A78BFA"/>
        <stop offset="100%" stop-color="#10B981" stop-opacity="0.2"/>
      </linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B132B"/>
        <stop offset="100%" stop-color="#040610"/>
      </linearGradient>
      <pattern id="stars" width="200" height="200" patternUnits="userSpaceOnUse">
        <circle cx="24" cy="34" r="1.1" fill="#F8FAFC" opacity="0.5"/>
        <circle cx="118" cy="18" r="0.9" fill="#00E5FF" opacity="0.6"/>
        <circle cx="172" cy="88" r="1.2" fill="#F8FAFC" opacity="0.35"/>
        <circle cx="64" cy="144" r="0.8" fill="#A78BFA" opacity="0.5"/>
        <circle cx="146" cy="172" r="1" fill="#F8FAFC" opacity="0.4"/>
      </pattern>
    </defs>

    <rect width="1600" height="900" fill="url(#sky)"/>
    <rect width="1600" height="600" fill="url(#stars)"/>
    <rect width="1600" height="900" fill="url(#horizonGlow)"/>
    <rect width="1600" height="900" fill="url(#cyanAura)"/>

    <!-- Subtle orbital horizon arcs -->
    <ellipse cx="880" cy="675" rx="760" ry="250" fill="none" stroke="rgba(0,229,255,0.12)" stroke-width="1.2" stroke-dasharray="6 10"/>
    <ellipse cx="880" cy="675" rx="560" ry="180" fill="none" stroke="rgba(124,58,237,0.16)" stroke-width="1"/>

    <!-- Background distant skyline layer -->
    <g fill="#0A1229" opacity="0.85">
      <rect x="70" y="540" width="46" height="140"/>
      <rect x="132" y="490" width="52" height="190"/>
      <rect x="206" y="520" width="38" height="160"/>
      <rect x="280" y="455" width="58" height="225"/>
      <rect x="360" y="498" width="44" height="182"/>
      <rect x="442" y="420" width="54" height="260"/>
      <rect x="528" y="470" width="60" height="210"/>
      <rect x="618" y="410" width="48" height="270"/>
      <rect x="702" y="388" width="54" height="292"/>
      <rect x="1030" y="430" width="52" height="250"/>
      <rect x="1110" y="465" width="62" height="215"/>
      <rect x="1198" y="412" width="48" height="268"/>
      <rect x="1280" y="480" width="56" height="200"/>
      <rect x="1364" y="515" width="46" height="165"/>
      <rect x="1438" y="548" width="58" height="132"/>
    </g>

    <!-- Foreground luxury architectural towers & iconic central spire -->
    <g fill="url(#towerGlass)" stroke="rgba(0,229,255,0.22)" stroke-width="1">
      <polygon points="180,680 180,500 225,478 242,680"/>
      <polygon points="322,680 322,425 376,396 376,680"/>
      <rect x="484" y="370" width="68" height="310" rx="2"/>
      <polygon points="596,680 612,350 656,350 672,680"/>
      <polygon points="736,680 746,320 798,292 806,680"/>

      <!-- Iconic futuristic stepped spire inspired by Dubai skyline -->
      <polygon points="888,680 888,430 902,415 902,315 914,300 914,218 924,204 924,118 928,88 932,118 932,204 942,218 942,300 954,315 954,415 968,430 968,680"/>

      <polygon points="998,680 1006,330 1054,358 1062,680"/>
      <rect x="1096" y="395" width="62" height="285" rx="2"/>
      <polygon points="1188,680 1204,435 1252,412 1264,680"/>
      <polygon points="1312,680 1326,485 1372,485 1384,680"/>
    </g>

    <!-- Illuminated edge accents on spire and glass facades -->
    <line x1="928" y1="88" x2="928" y2="680" stroke="url(#spireLight)" stroke-width="2.5"/>
    <circle cx="928" cy="88" r="5" fill="#00E5FF"/>
    <circle cx="928" cy="88" r="16" fill="#00E5FF" opacity="0.22"/>
    <line x1="798" y1="292" x2="798" y2="680" stroke="#7C3AED" stroke-opacity="0.55" stroke-width="1.5"/>
    <line x1="552" y1="370" x2="552" y2="680" stroke="#00E5FF" stroke-opacity="0.4" stroke-width="1.5"/>
    <line x1="1006" y1="330" x2="1006" y2="680" stroke="#FDE68A" stroke-opacity="0.45" stroke-width="1.5"/>

    <!-- Window shimmer bands -->
    <g stroke="rgba(248,250,252,0.18)" stroke-width="1.2">
      <line x1="496" y1="410" x2="540" y2="410"/>
      <line x1="496" y1="440" x2="540" y2="440"/>
      <line x1="496" y1="470" x2="540" y2="470"/>
      <line x1="756" y1="360" x2="792" y2="360"/>
      <line x1="756" y1="395" x2="792" y2="395"/>
      <line x1="756" y1="430" x2="792" y2="430"/>
      <line x1="1108" y1="440" x2="1146" y2="440"/>
      <line x1="1108" y1="475" x2="1146" y2="475"/>
      <line x1="1108" y1="510" x2="1146" y2="510"/>
    </g>

    <!-- Calm waterfront reflection -->
    <rect x="0" y="680" width="1600" height="220" fill="url(#water)"/>
    <line x1="0" y1="680" x2="1600" y2="680" stroke="rgba(0,229,255,0.45)" stroke-width="1.5"/>
    <g opacity="0.28">
      <line x1="928" y1="690" x2="928" y2="875" stroke="#00E5FF" stroke-width="3" stroke-dasharray="10 8"/>
      <line x1="798" y1="692" x2="798" y2="840" stroke="#7C3AED" stroke-width="2" stroke-dasharray="8 8"/>
      <line x1="1006" y1="692" x2="1006" y2="830" stroke="#FDE68A" stroke-width="2" stroke-dasharray="6 10"/>
      <line x1="552" y1="694" x2="552" y2="815" stroke="#00E5FF" stroke-width="1.8" stroke-dasharray="6 9"/>
    </g>
    <!-- Horizontal water ripples -->
    <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
      <line x1="220" y1="720" x2="1380" y2="720"/>
      <line x1="140" y1="762" x2="1460" y2="762"/>
      <line x1="300" y1="808" x2="1300" y2="808"/>
      <line x1="180" y1="854" x2="1420" y2="854"/>
    </g>
  </svg>`;

  await sharp(Buffer.from(svg))
    .jpeg({ quality: 92 })
    .toFile(path.join(ASSETS_DIR, "dubai-vision.jpg"));
}

async function main() {
  const profilePath = path.join(ASSETS_DIR, "profile.jpg");
  if (!fs.existsSync(profilePath)) {
    console.log("Generating fallback profile image...");
    await generateProfileImage();
  } else {
    console.log("Preserving existing real profile photo at public/assets/profile.jpg");
  }
  console.log("Generating Dubai vision artwork...");
  await generateDubaiVisionImage();
  console.log("Generating project architectural visuals...");
  await generateProjectVisuals();
  const cvPath = path.join(ASSETS_DIR, "Thangavel-Thaparithan-CV.pdf");
  if (!fs.existsSync(cvPath)) {
    console.log("Generating fallback verified CV PDF...");
    await generateVerifiedCvPdf();
  } else {
    console.log("Preserving existing real CV PDF at public/assets/Thangavel-Thaparithan-CV.pdf");
  }
  console.log("All portfolio assets generated successfully.");
}

main().catch((err) => {
  console.error("Asset generation failed:", err);
  process.exit(1);
});
