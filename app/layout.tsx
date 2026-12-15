import type { Metadata, Viewport } from "next";
import {
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import { PROFILE } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollAmbientAura } from "@/components/3d/ScrollAmbientAura";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { InitialLoader } from "@/components/ui/InitialLoader";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { PrivacyAnalytics } from "@/components/Analytics";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050814" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Thangavel Thaparithan (Zynor) — Interactive 3D Developer Portfolio",
    template: "%s | Thangavel Thaparithan",
  },
  description:
    "Interactive 3D software engineering portfolio of Thangavel Thaparithan (Zynor) — HND in Software Engineering Completed (Waiting for Final Results). Full-Stack Web, Native Android (Kotlin/Jetpack Compose), AI Tools & Quantitative Research. Creator of ZYNOR-humanize, Z-editz, Z Scan & Z-EXAM.",
  keywords: [
    "Thangavel Thaparithan",
    "T. Thaparithan",
    "Zynor",
    "ZYNOR CREATION",
    "ZYNOR TECH",
    "Software Engineer Sri Lanka",
    "Batticaloa Software Developer",
    "Android Kotlin Jetpack Compose Developer",
    "TypeScript Next.js React Developer",
    "Python FastAPI Developer",
    "Gemini AI Developer",
    "Data Science SPSS Power BI",
    "ICT Tutor Sri Lanka",
    "Tamil ICT Tutor",
    "thaparithan.com",
  ],
  authors: [{ name: PROFILE.fullName, url: siteUrl }],
  creator: PROFILE.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ta_LK"],
    url: siteUrl,
    siteName: "Thangavel Thaparithan — ZYNOR",
    title: "Thangavel Thaparithan (Zynor) — Interactive 3D Developer Portfolio",
    description:
      "Full-Stack Software Engineer, Android & AI Tool Builder — ZYNOR-humanize, Z-editz, Z Scan, Z-EXAM & Quantitative Security Research.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thangavel Thaparithan (Zynor) — Interactive 3D Developer Portfolio",
    description:
      "Full-Stack Software Engineer, Android (Kotlin/Compose) & AI Tool Builder. HND Completed (Waiting for Final Results).",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  alternateName: ["T. Thaparithan", "Zynor"],
  url: siteUrl,
  image: `${siteUrl}${PROFILE.profileImage}`,
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phone,
  jobTitle: PROFILE.headline.en,
  description: PROFILE.introduction.en,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Batticaloa",
    addressCountry: "LK",
  },
  sameAs: [
    PROFILE.socials.github,
    PROFILE.socials.instagram,
    PROFILE.socials.x,
    PROFILE.socials.facebook,
    PROFILE.scholarDeskUrl,
  ],
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "ESOFT Metro Campus",
    },
    {
      "@type": "EducationalOrganization",
      name: "IDM Achievers International Campus",
    },
    {
      "@type": "EducationalOrganization",
      name: "BT/Shivananda National School, Batticaloa",
    },
  ],
  knowsLanguage: ["Tamil", "English"],
  knowsAbout: [
    "Software Engineering",
    "Full-Stack Web Development",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "FastAPI",
    "Android Development",
    "Kotlin",
    "Jetpack Compose",
    "CameraX",
    "Gemini AI Integration",
    "Docker",
    "Power BI",
    "IBM SPSS Statistics",
    "Supabase",
    "Firebase",
    "Cisco Packet Tracer",
    "Data Cleaning & Exploratory Data Analysis",
    "ICT & Mathematics Education",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Thangavel Thaparithan (Zynor) Portfolio",
  url: siteUrl,
  inLanguage: ["en", "ta"],
  author: {
    "@type": "Person",
    name: PROFILE.fullName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${syne.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('tt-portfolio-theme');
                  if (saved === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                  var lang = localStorage.getItem('tt-portfolio-locale');
                  if (lang === 'ta' || lang === 'en') {
                    document.documentElement.lang = lang;
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased selection:bg-cyan-500/25">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-lg focus:bg-[#00E5FF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#050814]"
          >
            Skip to main content
          </a>
          <ScrollProgressBar />
          <InitialLoader />
          <CursorGlow />
          <ScrollAmbientAura />
          <Navbar />
          <main id="main-content" className="relative z-10">
            {children}
          </main>
          <Footer />
          <PrivacyAnalytics />
        </Providers>
      </body>
    </html>
  );
}
