"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Globe,
  Info,
  Quote,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  LEGACY_MILESTONES,
  LEGACY_SECTION,
  ROADMAP_MANTRA,
  ZYNOR_ROADMAP_STAGES,
} from "@/data/journey";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { ZynorLogo } from "@/components/ui/ZynorLogo";
import { cn } from "@/lib/utils";

export function JourneyVisionSection() {
  const { ui, tr } = useLocale();
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(LEGACY_MILESTONES[0].id);
  const zynorTech = PROFILE.brands.zynorTech;

  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PART 1: BEYOND DEVELOPMENT — BUILDING TOWARDS ZYNOR TECH */}
        <SectionHeading
          eyebrow={ui.journey.eyebrow}
          title={ui.journey.heading}
          subtitle={ui.journey.subtitle}
          accent="violet"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ZYNOR_ROADMAP_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <TiltSpotlightCard accent={stage.accent} className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                    {stage.code}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                      stage.status === "current" || stage.status === "active"
                        ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : stage.status === "upcoming"
                          ? "border-cyan-500/35 bg-cyan-500/10 text-[#0095B3] dark:text-[#00E5FF]"
                          : "border-violet-500/35 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                    )}
                  >
                    {tr(stage.statusLabel)}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-heading)]">
                  {tr(stage.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                  {tr(stage.description)}
                </p>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Mantra Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-10 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-violet-500/15 to-emerald-500/10 p-6 text-center backdrop-blur-xl sm:p-8"
        >
          <p className="font-display text-lg font-bold tracking-tight text-[var(--text-heading)] sm:text-2xl">
            &ldquo;{tr(ROADMAP_MANTRA)}&rdquo;
          </p>
        </motion.div>

        {/* PART 2: ZYNOR TECH BRAND MANIFESTO & MY DREAM. MY JOURNEY. MY LEGACY. */}
        <div className="relative mt-24 overflow-hidden rounded-3xl border border-white/10 bg-[#050814] text-slate-100 shadow-2xl">
          {/* Dubai Atmospheric Skyline Backdrop */}
          <div className="relative min-h-[380px] w-full overflow-hidden sm:min-h-[460px]">
            <Image
              src="/assets/dubai-skyline-real.jpg"
              alt="Photorealistic Dubai Burj Khalifa skyline at night for ZYNOR TECH vision"
              fill
              sizes="100vw"
              className="object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/60 to-[#050814]" />

            <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 lg:p-14">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    {ui.journey.legacyEyebrow}
                  </span>
                  <h2 className="text-gradient-gold-cyan mt-5 font-syne text-3xl font-extrabold tracking-tight sm:text-5xl">
                    {tr(LEGACY_SECTION.heading)}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                    {tr(LEGACY_SECTION.lead)}
                  </p>
                </div>

                {/* Real ZYNOR Full Transparent Logo Showcase */}
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#060B1B]/75 p-6 backdrop-blur-xl lg:col-span-4">
                  <ZynorLogo variant="full" forceDark className="h-40 w-auto sm:h-44" />
                  <p className="mt-3 text-center font-mono text-[11px] font-semibold tracking-[0.18em] text-[#00E5FF]">
                    {tr(zynorTech.tagline)}
                  </p>
                </div>
              </div>

              {/* Stylized World Horizon Connection SVG: Batticaloa -> Dubai -> Global */}
              <div className="mt-8 rounded-2xl border border-white/10 bg-[#070C1D]/75 p-4 backdrop-blur-md sm:p-6">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                    <Globe className="h-3.5 w-3.5" />
                    <span>{ui.journey.mapCaption}</span>
                  </div>
                  <span className="hidden font-mono text-[10px] text-slate-400 sm:inline">
                    DUBAI HQ · GLOBAL EXPANSION VISION
                  </span>
                </div>

                <svg
                  viewBox="0 0 960 150"
                  role="img"
                  aria-label="Global vision trajectory from Batticaloa Sri Lanka to Dubai UAE and global markets"
                  className="h-28 w-full sm:h-32"
                >
                  <defs>
                    <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#00E5FF" />
                      <stop offset="52%" stopColor="#A78BFA" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                  <line x1="20" y1="110" x2="940" y2="110" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" />
                  <line x1="20" y1="60" x2="940" y2="60" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 6" />

                  <path
                    d="M 135 106 Q 315 18 495 72"
                    fill="none"
                    stroke="url(#routeGrad)"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                  />
                  <path
                    d="M 495 72 Q 670 16 835 66"
                    fill="none"
                    stroke="url(#routeGrad)"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                  />

                  <circle cx="135" cy="106" r="14" fill="#00E5FF" fillOpacity="0.16" />
                  <circle cx="135" cy="106" r="6" fill="#00E5FF" />
                  <text x="135" y="136" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">
                    Batticaloa, Sri Lanka
                  </text>

                  <circle cx="495" cy="72" r="18" fill="#A78BFA" fillOpacity="0.18" />
                  <circle cx="495" cy="72" r="7" fill="#FDE68A" />
                  <text x="495" y="106" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700">
                    Dubai, UAE · Master&apos;s &amp; ZYNOR TECH HQ
                  </text>

                  <circle cx="835" cy="66" r="15" fill="#10B981" fillOpacity="0.18" />
                  <circle cx="835" cy="66" r="6" fill="#10B981" />
                  <text x="835" y="100" textAnchor="middle" fill="#A7F3D0" fontSize="12" fontWeight="700">
                    Worldwide Expansion
                  </text>
                </svg>
              </div>
            </div>
          </div>

          <div className="p-6 pt-2 sm:p-10 lg:p-14 lg:pt-4">
            {/* MEANING OF ZYNOR: Z · Y · N · O · R */}
            <div className="rounded-2xl border border-cyan-500/25 bg-slate-900/65 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#00E5FF]">
                  {ui.journey.meaningTitle}
                </h3>
                <span className="font-mono text-[11px] text-slate-400">
                  ZENITH · YIELDING · NEXT-GEN · OPTIMIZATION · REVOLUTION
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {zynorTech.acronym.map((item) => (
                  <div
                    key={item.letter}
                    className="group rounded-xl border border-white/10 bg-[#050814]/80 p-4 transition hover:border-[#00E5FF]/50"
                  >
                    <span className="font-syne text-3xl font-extrabold text-gradient-cyan">
                      {item.letter}
                    </span>
                    <p className="mt-2 font-display text-base font-bold text-white">
                      {item.word}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {tr(item.desc)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Vision, Mission, Tagline Triptych */}
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.07] p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00E5FF]">
                    <Compass className="h-3.5 w-3.5" />
                    {ui.journey.visionLabel}
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-white">
                    {tr(zynorTech.vision)}
                  </p>
                </div>

                <div className="rounded-xl border border-violet-500/25 bg-violet-500/[0.08] p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#A78BFA]">
                    <Target className="h-3.5 w-3.5" />
                    {ui.journey.missionLabel}
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-white">
                    {tr(zynorTech.mission)}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#10B981]">
                    <Zap className="h-3.5 w-3.5" />
                    {ui.journey.taglineLabel}
                  </div>
                  <p className="mt-2 font-display text-base font-bold text-white">
                    {tr(zynorTech.tagline)}
                  </p>
                </div>
              </div>
            </div>

            {/* Three Vision Pillars */}
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {LEGACY_SECTION.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md transition hover:border-cyan-400/35"
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00E5FF]">
                    {tr(pillar.badge)}
                  </span>
                  <h3 className="mt-3 flex items-center gap-2 font-display text-lg font-bold text-white">
                    {pillar.id === "zynor-tech-company" && (
                      <Building2 className="h-4 w-4 shrink-0 text-amber-300" />
                    )}
                    {tr(pillar.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {tr(pillar.summary)}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {pillar.points.map((pt) => (
                      <li key={pt.en} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                        <span>{tr(pt)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Exact 5-Step Interactive Pathway: HND -> Top-Up -> Master's in Dubai -> PhD -> ZYNOR TECH */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/55 p-6">
              <div className="flex items-center gap-2 text-amber-300">
                <Compass className="h-4 w-4" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
                  {ui.journey.timelineHeading}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {LEGACY_MILESTONES.map((ms, index) => {
                  const isActive = ms.id === activeMilestoneId;
                  return (
                    <React.Fragment key={ms.id}>
                      <button
                        type="button"
                        onClick={() => setActiveMilestoneId(ms.id)}
                        className={cn(
                          "rounded-xl border px-4 py-3 text-left transition",
                          isActive
                            ? "border-[#00E5FF] bg-[#00E5FF]/15 text-white shadow-[0_0_24px_rgba(0,229,255,0.2)]"
                            : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                        )}
                      >
                        <p className="font-mono text-[11px] font-bold tracking-wider">
                          {tr(ms.label)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{tr(ms.sublabel)}</p>
                      </button>
                      {index < LEGACY_MILESTONES.length - 1 && (
                        <ArrowRight className="hidden h-4 w-4 shrink-0 text-cyan-400/70 sm:block" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Prominent Personal Statement & ZYNOR Signature */}
            <div className="mt-8 rounded-2xl border border-violet-500/35 bg-gradient-to-br from-violet-950/50 via-slate-900/80 to-cyan-950/40 p-6 sm:p-9">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                <Quote className="h-4 w-4" />
                <span>{ui.journey.statementHeading}</span>
              </div>
              <blockquote className="mt-4 space-y-4 font-display text-lg leading-relaxed text-slate-100 sm:text-xl lg:text-2xl">
                <p>&ldquo;{tr(LEGACY_SECTION.personalStatementP1)}&rdquo;</p>
                <p className="font-bold text-[#00E5FF]">
                  &ldquo;{tr(LEGACY_SECTION.personalStatementP2)}&rdquo;
                </p>
              </blockquote>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-gradient-gold-cyan font-syne text-base font-extrabold tracking-wide sm:text-xl">
                  {tr(LEGACY_SECTION.zynorSignature)}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 text-xs text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              <p>{tr(LEGACY_SECTION.futureGoalNotice)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
