"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Cpu,
  ExternalLink,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
  Rocket,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { ZynorLogo } from "@/components/ui/ZynorLogo";

export function AboutSection() {
  const { ui, tr } = useLocale();

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.about.eyebrow}
          title={ui.about.heading}
          subtitle={tr(PROFILE.headline)}
        />

        {/* Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Real Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 lg:row-span-2"
          >
            <TiltSpotlightCard accent="cyan" className="studio-card-rim flex h-full flex-col p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#050814]">
                <Image
                  src={PROFILE.profileImage}
                  alt={PROFILE.fullName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition duration-700 hover:scale-[1.03]"
                  priority
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050814]/85 via-[#050814]/30 to-transparent" />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#00E5FF]">
                      {PROFILE.personalIdentity.toUpperCase()}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-[#050814]/80 p-1.5 backdrop-blur-md">
                    <ZynorLogo variant="mark" forceDark className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-[var(--text-muted)]">
                <span>{tr(PROFILE.location)}</span>
                <span className="text-[#10B981]">● {PROFILE.personalIdentity}</span>
              </div>
            </TiltSpotlightCard>
          </motion.div>

          {/* Professional Biography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-8"
          >
            <TiltSpotlightCard accent="violet" className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#6D28D9] dark:text-[#A78BFA]">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
                  {ui.about.bioTitle}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                {tr(PROFILE.aboutStory.p1)}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                {tr(PROFILE.aboutStory.p2)}
              </p>
            </TiltSpotlightCard>
          </motion.div>

          {/* Education Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <TiltSpotlightCard accent="emerald" className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 text-[#059669] dark:text-[#10B981]">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                    {ui.about.educationCardTitle}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-heading)]">
                  HND in Software Engineering
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  ESOFT Metro Campus · Pearson UK
                </p>
              </div>
              <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                <p className="font-mono text-[11px] font-bold leading-snug text-emerald-700 dark:text-emerald-300">
                  {tr(PROFILE.educationStatusBadge)}
                </p>
              </div>
            </TiltSpotlightCard>
          </motion.div>

          {/* Location & Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-4"
          >
            <TiltSpotlightCard accent="cyan" className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 text-[#0095B3] dark:text-[#00E5FF]">
                  <Globe2 className="h-4 w-4" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                    {ui.about.locationTitle}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-[var(--text-heading)]">
                  <MapPin className="h-4 w-4 text-[#00E5FF]" />
                  <span className="font-display text-base font-bold">
                    {tr(PROFILE.location)}
                  </span>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {PROFILE.languages.map((lang) => (
                  <div
                    key={lang.name.en}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-[var(--text-heading)]">
                      {tr(lang.name)}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {tr(lang.level)}
                    </span>
                  </div>
                ))}
              </div>
            </TiltSpotlightCard>
          </motion.div>

          {/* Technical Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="lg:col-span-12"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="flex items-center gap-2.5 text-[#0095B3] dark:text-[#00E5FF]">
                  <Cpu className="h-4 w-4" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
                    {ui.about.interestsTitle}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)]">
                  {ui.about.builderCardTitle}: {PROFILE.personalIdentity}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest.en}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-4 py-2 text-xs font-medium text-[var(--text-heading)]"
                  >
                    {tr(interest)}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Personal Brand Architecture: ZYNOR CREATION vs ZYNOR TECH */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2.5">
            <Compass className="h-4 w-4 text-[#00E5FF]" />
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-heading)]">
              {ui.about.brandComparisonTitle}
            </h3>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* A. ZYNOR CREATION */}
            <TiltSpotlightCard accent="cyan" className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-[#00E5FF]">
                    <Layers className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-xl font-bold text-[var(--text-heading)]">
                      {PROFILE.brands.zynorCreation.name}
                    </h4>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#0095B3] dark:text-[#00E5FF]">
                      {tr(PROFILE.brands.zynorCreation.status)}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  {ui.about.activeNow}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)]">
                {tr(PROFILE.brands.zynorCreation.summary)}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {PROFILE.brands.zynorCreation.domains.map((domain) => (
                  <span
                    key={domain.en}
                    className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-[var(--text-heading)]"
                  >
                    {tr(domain)}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0095B3] hover:underline dark:text-[#00E5FF]"
                >
                  {ui.hero.exploreProjects} →
                </Link>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                >
                  github.com/Thaparithan
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </TiltSpotlightCard>

            {/* B. ZYNOR TECH */}
            <TiltSpotlightCard accent="violet" className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10 p-2">
                    <ZynorLogo variant="mark" className="h-6 w-6" />
                  </span>
                  <div>
                    <h4 className="font-display text-xl font-bold text-[var(--text-heading)]">
                      {PROFILE.brands.zynorTech.name}
                    </h4>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                      {tr(PROFILE.brands.zynorTech.tagline)}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                  <Rocket className="h-3 w-3" />
                  {ui.about.futureVision}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)]">
                {tr(PROFILE.brands.zynorTech.summary)}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {PROFILE.brands.zynorTech.plannedDomains.map((domain) => (
                  <span
                    key={domain.en}
                    className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-[var(--text-heading)]"
                  >
                    {tr(domain)}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href="/#journey"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#6D28D9] hover:underline dark:text-[#A78BFA]"
                >
                  {tr(PROFILE.brands.zynorTech.vision)} →
                </Link>
              </div>
            </TiltSpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
