import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollAmbientAura } from "@/components/3d/ScrollAmbientAura";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { SkipLink } from "@/components/ui/SkipLink";
import { PrivacyAnalytics } from "@/components/Analytics";
import "./globals.css";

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
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Thangavel Thaparithan — Software Engineer & Full-Stack Developer",
    template: "%s | Thangavel Thaparithan",
  },
  description:
    "Software engineering portfolio of Thangavel Thaparithan (Zynor). HND in Software Engineering completed (awaiting final results). Full-stack web applications, native Android apps in Kotlin and Jetpack Compose, applied AI tools, and quantitative SPSS security research.",
  keywords: [
    "Thangavel Thaparithan",
    "T. Thaparithan",
    "Zynor",
    "ZYNOR CREATION",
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
    siteName: "Thangavel Thaparithan",
    title: "Thangavel Thaparithan — Software Engineer & Full-Stack Developer",
    description:
      "Full-stack web platforms, offline-first Kotlin/Compose Android apps, applied AI tools, and quantitative research.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thangavel Thaparithan — Software Engineer & Full-Stack Developer",
    description:
      "Full-stack web, native Android (Kotlin/Compose), and applied AI engineering. HND completed (awaiting final results).",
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
  name: "Thangavel Thaparithan — Software Engineer",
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
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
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
      <body className="min-h-screen font-sans antialiased selection:bg-blue-500/20">
        <Providers>
          <SkipLink />
          <ScrollProgressBar />
          <ScrollAmbientAura />
          <Navbar />
          <main id="main-content" className="relative z-10 overflow-x-clip">
            {children}
          </main>
          <Footer />
          <PrivacyAnalytics />
        </Providers>
      </body>
    </html>
  );
}
