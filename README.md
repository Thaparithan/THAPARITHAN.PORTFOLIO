# Thangavel Thaparithan — Interactive 3D Developer Portfolio

Premium, production-ready interactive 3D developer portfolio for **Thangavel Thaparithan (T. Thaparithan · Zynor)** representing **ZYNOR CREATION** (current independent development identity) and the long-term global vision of **ZYNOR TECH** (*Beyond Technology. Towards Tomorrow.*).

---

## Key Features

- **Luxury Cyber-Minimalist Editorial Design** — Dark Mode by default (`#050814`, `#00E5FF`, `#7C3AED`, `#10B981`) with persistent Light Mode toggle and accessible contrast.
- **Immersive Three.js / React Three Fiber 3D Hero Core** — Glassmorphic geometric icosahedron, glowing quantum lattice, orbiting nodes, depth particles, interactive mouse parallax, GSAP ScrollTrigger lighting transitions, off-screen animation pausing, capped DPR, mobile optimization, and `prefers-reduced-motion` support.
- **Full Bilingual Support (`EN | தமிழ்`)** — Instant English and Tamil switching across all sections, navigation, forms, and UI with persistent preference and crisp `Noto Sans Tamil` Unicode rendering.
- **Automatic + Manual GitHub Project Integration** — Fetches live public repositories from `github.com/Thaparithan` with 30-minute caching and graceful offline fallback, while strictly prioritizing manually curated descriptions, screenshots, categories, featured status, and full case study pages (`/projects/[slug]`).
- **Comprehensive Portfolio Narrative**:
  - Hero + Real Portrait + ZYNOR Logo + Kinetic Marquee + Verified Trust Bar (`HND Completed`, `ZYNOR Software Projects`, `GitHub Development`, `ICT & Maths Tutor`)
  - About Bento Grid + ZYNOR CREATION vs ZYNOR TECH Brand Architecture
  - Top 3 Featured Showcase (`Z-EXAM`, `Z Scan: PDF Maker`, `Scholar Desk`) + `Z-editz`, `ZView`, `ZYNOR-humanize`, `Z-CLIPING`, `Thurai Hardware`, Academic Systems & Live GitHub Sync
  - 5-Domain Technical Skills (recognizable icons, zero invented percentages)
  - Experience Timeline + **Amazon KDP Independent Publishing (`zynor kids`)**
  - **Teaching, Education & Knowledge Sharing** (School ICT/Maths, State & Open University ICT, International Tamil Students, Student-Notes-First Teaching + dedicated Teaching WhatsApp `0762000458` & emails `thaparithan2004r@gmail.com` / `thaparithan29@gmail.com`)
  - **Independent Freelancing & Digital Services** (AI-Assisted Services, Ethical Academic Support, Collaborative **Scholar Desk** Platform + dedicated Freelance WhatsApp `0759596420` & email `zynor.tta29@gmail.com`)
  - **Education & Achievements (`LEARN. BUILD. INNOVATE.`)** — HND Completed (Waiting for Final Results) → Data Science Top-Up → Master's in Dubai → PhD → ZYNOR TECH
  - **Beyond Development — Building Towards ZYNOR TECH** + **MY DREAM. MY JOURNEY. MY LEGACY.** (ZYNOR Acronym, Vision, Mission, Tagline, Core Focus & Dubai Skyline)
- **Two Separate Inquiry Systems**:
  - Teaching & Tutoring Booking Inquiry (`/#booking` & `/booking/teaching` → `POST /api/inquiries/teaching`)
  - Freelance & Digital Service Request (`/#booking` & `/booking/freelance` → `POST /api/inquiries/freelance`)
  - Built with Zod validation, honeypot spam protection, rate limiting, explicit non-auto-confirmation notices, and Resend / SMTP delivery.
- **MDX Bilingual Blog & Article Platform (`/blog` & `/blog/[slug]`)** — English & Tamil articles, 10 categories, instant search, tag filtering, automatic reading time, Article JSON-LD, and social sharing.
- **Online CV Preview & PDF Download** — Interactive structured summary + embedded PDF preview + download (`/assets/Thangavel-Thaparithan-CV.pdf`).
- **SEO & Production Readiness for `thaparithan.com`** — Dynamic OpenGraph card, canonical URLs, `sitemap.xml`, `robots.txt`, `Person` & `WebSite` JSON-LD, security headers, and optional privacy-conscious analytics (Plausible / Umami).

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **3D & Motion:** Three.js, React Three Fiber, Drei, Framer Motion, GSAP (ScrollTrigger), Lenis
- **Icons:** Lucide React
- **Validation & Email:** Zod, Resend, Nodemailer
- **Blog Publishing:** File-based MDX/Markdown (`gray-matter`, `react-markdown`, `remark-gfm`)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template and configure optional keys
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Useful Scripts

```bash
npm run dev              # Development server
npm run typecheck        # Strict TypeScript check
npm run lint             # ESLint validation
npm run build            # Production build
npm run start            # Serve production build
npm run generate-assets  # Regenerate SVG-derived project visuals & verified CV PDF
```

---

## Project Structure

```text
app/
  api/
    contact/route.ts               # Direct contact form endpoint
    github/route.ts                # Automatic + manual GitHub repository merge
    inquiries/teaching/route.ts    # Dedicated teaching booking endpoint
    inquiries/freelance/route.ts   # Dedicated freelance service request endpoint
  blog/                            # Blog listing & [slug] article pages
  booking/teaching/                # Dedicated shareable teaching inquiry page
  booking/freelance/               # Dedicated shareable freelance request page
  projects/[slug]/                 # Individual project case studies
  layout.tsx                       # Root layout, fonts, SEO, JSON-LD
  page.tsx                         # Main flagship portfolio page
  not-found.tsx                    # Custom 404 page
  opengraph-image.tsx              # Dynamic OpenGraph social preview
  robots.ts                        # robots.txt generator
  sitemap.ts                       # Dynamic XML sitemap
components/
  3d/                              # HeroCoreScene, HeroCoreWrapper, ScrollAmbientAura
  blog/                            # BlogListClient, ArticleShareBar
  booking/                         # Separate TeachingBookingForm & FreelanceRequestForm
  layout/                          # Navbar, Footer
  projects/                        # ProjectCaseStudyView
  sections/                        # All modular portfolio sections
  ui/                              # TiltSpotlightCard, CursorGlow, InitialLoader, TechIcon
content/blog/                      # English & Tamil .mdx blog articles
data/                              # Centralized editable content (profile, projects, skills, etc.)
hooks/                             # useLocale, useTheme, useReducedMotion
lib/                               # github.ts, blog.ts, email.ts, utils.ts
public/assets/                     # profile.jpg, dubai-vision.jpg, Thangavel-Thaparithan-CV.pdf
public/projects/                   # Project screenshots (all replaceable)
types/                             # Centralized TypeScript interfaces
```

---

## How to Customize & Update Content

1. **Replace Your Profile Photo**: Replace `public/assets/profile.jpg` with your own high-resolution portrait (recommended 4:5 aspect ratio, e.g. `900x1125`).
2. **Replace Your CV PDF**: Replace `public/assets/Thangavel-Thaparithan-CV.pdf` with your latest exported CV PDF — the Download, Open in New Tab, and embedded PDF viewer update automatically.
3. **Replace Project Screenshots**: Replace any PNG inside `public/projects/` (keeping the same filename, or updating `screenshot` inside `data/projects.ts`), including `public/projects/scholar-desk.png`.
4. **Update Portfolio Data**: Edit files inside `data/` (`profile.ts`, `projects.ts`, `skills.ts`, `experience.ts`, `education.ts`, `journey.ts`, `booking.ts`, `i18n.ts`).
5. **Publish a New Blog Article (English or Tamil)**: Add a new `.mdx` file inside `content/blog/` with frontmatter:

```markdown
---
title: "Your Article Title"
excerpt: "Concise summary shown on cards and SEO metadata."
date: "2026-12-15"
category: "Software Engineering"
tags: ["TypeScript", "Next.js"]
language: "en" # Use "ta" for Tamil articles
featured: true
author: "Thangavel Thaparithan"
---

Write your Markdown content here...
```

---

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full Vercel deployment, custom domain (`thaparithan.com`), DNS, SSL/HTTPS, WWW redirect, and email provider setup instructions.
