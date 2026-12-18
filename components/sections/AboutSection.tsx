"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { ZynorLogo } from "@/components/ui/ZynorLogo";

export function AboutSection() {
  const { locale, ui, tr } = useLocale();
  const isTa = locale === "ta";

  return (
    <section id="about" className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.about.eyebrow}
          title={ui.about.heading}
          subtitle={tr(PROFILE.headline)}
        />

        {/* Bento Grid */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="mx-auto w-full max-w-[280px] min-w-0 lg:col-span-4 lg:row-span-2 lg:max-w-none"
          >
            <TiltSpotlightCard className="flex h-full flex-col p-3.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <Image
                  src={PROFILE.profileImage}
                  alt={PROFILE.fullName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-semibold tracking-[-0.015em] text-[var(--text-heading)]">
                    {PROFILE.fullName}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {tr(PROFILE.location)}
                  </p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5">
                  <ZynorLogo variant="mark" className="h-4 w-4" />
                </span>
              </div>
            </TiltSpotlightCard>
          </motion.div>

          {/* Biography */}
          <div className="min-w-0 lg:col-span-8">
            <TiltSpotlightCard className="p-4 sm:p-7">
              <p className="font-mono text-xs text-[var(--text-muted)]">{ui.about.bioTitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                {tr(PROFILE.aboutStory.p1)}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                {tr(PROFILE.aboutStory.p2)}
              </p>
            </TiltSpotlightCard>
          </div>

          {/* Academic Standing */}
          <div className="min-w-0 lg:col-span-4">
            <TiltSpotlightCard className="flex h-full flex-col justify-between p-4 sm:p-6">
              <div>
                <div className="flex items-center gap-2 text-[var(--text-muted)]">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono text-xs">{ui.about.educationCardTitle}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                  {isTa ? "மென்பொருள் பொறியியல் HND" : "HND in Software Engineering"}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  ESOFT Metro Campus · Pearson UK
                </p>
              </div>
              <div className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2">
                <p className="font-mono text-xs text-[var(--text-heading)]">
                  {tr(PROFILE.educationStatusBadge)}
                </p>
              </div>
            </TiltSpotlightCard>
          </div>

          {/* Location & Languages */}
          <div className="min-w-0 lg:col-span-4">
            <TiltSpotlightCard className="flex h-full flex-col justify-between p-4 sm:p-6">
              <div>
                <div className="flex items-center gap-2 text-[var(--text-muted)]">
                  <Globe2 className="h-4 w-4" />
                  <span className="font-mono text-xs">{ui.about.locationTitle}</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-[var(--text-heading)]">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  <span className="text-base font-semibold tracking-[-0.02em]">
                    {tr(PROFILE.location)}
                  </span>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {PROFILE.languages.map((lang) => (
                  <div
                    key={lang.name.en}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[var(--text-heading)]">{tr(lang.name)}</span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] sm:text-xs">
                      {tr(lang.level)}
                    </span>
                  </div>
                ))}
              </div>
            </TiltSpotlightCard>
          </div>

          {/* Focus Areas */}
          <div className="min-w-0 lg:col-span-12">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {ui.about.interestsTitle}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {ui.about.builderCardTitle}: {PROFILE.personalIdentity}
                </span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest.en}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-heading)]"
                  >
                    {tr(interest)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Work & Direction: ZYNOR CREATION vs ZYNOR TECH */}
        <div className="mt-10">
          <h3 className="mb-4 font-mono text-xs text-[var(--text-muted)]">
            {ui.about.brandComparisonTitle}
          </h3>

          <div className="grid gap-4 lg:grid-cols-2">
            <TiltSpotlightCard className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-heading)]">
                    <Layers className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                      {PROFILE.brands.zynorCreation.name}
                    </h4>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      {tr(PROFILE.brands.zynorCreation.status)}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                  {ui.about.activeNow}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)]">
                {tr(PROFILE.brands.zynorCreation.summary)}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {PROFILE.brands.zynorCreation.domains.map((domain) => (
                  <span
                    key={domain.en}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-body)]"
                  >
                    {tr(domain)}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
                >
                  <span>{ui.hero.exploreProjects}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                >
                  github.com/Thaparithan
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </TiltSpotlightCard>

            <TiltSpotlightCard className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5">
                    <ZynorLogo variant="mark" className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                      {PROFILE.brands.zynorTech.name}
                    </h4>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      {tr(PROFILE.brands.zynorTech.status)}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                  {ui.about.futureVision}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)]">
                {tr(PROFILE.brands.zynorTech.summary)}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {PROFILE.brands.zynorTech.plannedDomains.map((domain) => (
                  <span
                    key={domain.en}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-body)]"
                  >
                    {tr(domain)}
                  </span>
                ))}
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href="/#journey"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
                >
                  <span>{isTa ? "திட்டமிட்ட வழித்தடத்தைப் பார்க்க" : "View roadmap"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </TiltSpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
