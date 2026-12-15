"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { FREELANCING_SECTION } from "@/data/experience";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { GmailBrandIcon, WhatsAppBrandIcon } from "@/components/ui/SocialIcons";

export function FreelancingSection() {
  const { ui, tr } = useLocale();

  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.freelance.eyebrow}
          title={tr(FREELANCING_SECTION.title)}
          subtitle={tr(FREELANCING_SECTION.subtitle)}
          accent="cyan"
        />

        {/* Dedicated Freelancing Contact Banner */}
        <div className="glass-panel mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono font-semibold uppercase tracking-[0.18em] text-[#059669] dark:text-[#10B981]">
              {ui.freelance.directContactLabel}:
            </span>
            <a
              href={PROFILE.contacts.freelance.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              <WhatsAppBrandIcon className="h-4 w-4" />
              WhatsApp: {PROFILE.contacts.freelance.whatsappDisplay}
            </a>
            <a
              href={`mailto:${PROFILE.contacts.freelance.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-3.5 py-1.5 font-mono text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
            >
              <GmailBrandIcon className="h-4 w-4" />
              {PROFILE.contacts.freelance.email}
            </a>
          </div>
          <Link
            href="/booking/freelance"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0095B3] hover:underline dark:text-[#00E5FF]"
          >
            {ui.freelance.requestServiceCta} →
          </Link>
        </div>

        {/* Top Dual Service Cards: AI Digital Services + Academic Support */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* 1. AI-Assisted Digital Services */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
          >
            <TiltSpotlightCard accent="cyan" className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#0095B3] dark:text-[#00E5FF]">
                <Sparkles className="h-5 w-5" />
                <h3 className="font-display text-xl font-bold text-[var(--text-heading)]">
                  {ui.freelance.aiServicesTitle}
                </h3>
              </div>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {FREELANCING_SECTION.aiServices.map((svc) => (
                  <li
                    key={svc.en}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3 text-sm text-[var(--text-body)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                    <span>{tr(svc)}</span>
                  </li>
                ))}
              </ul>
            </TiltSpotlightCard>
          </motion.div>

          {/* 2. Freelance Academic & University Support */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <TiltSpotlightCard accent="emerald" className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2.5 text-[#059669] dark:text-[#10B981]">
                  <FileText className="h-5 w-5" />
                  <h3 className="font-display text-xl font-bold text-[var(--text-heading)]">
                    {ui.freelance.academicTitle}
                  </h3>
                </div>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {FREELANCING_SECTION.academicSupport.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3 text-sm text-[var(--text-body)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{tr(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ethical Academic Support Integrity Notice */}
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <p>{tr(FREELANCING_SECTION.academicIntegrityNotice)}</p>
              </div>
            </TiltSpotlightCard>
          </motion.div>
        </div>

        {/* 3. Scholar Desk Collaborative Platform Feature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <TiltSpotlightCard accent="violet" maxTilt={3} className="studio-card-rim overflow-hidden">
            <div className="grid items-center lg:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#050814] lg:col-span-5 lg:aspect-auto lg:h-full lg:border-r lg:border-b-0">
                <Image
                  src={FREELANCING_SECTION.scholarDesk.screenshot}
                  alt="Scholar Desk — Academic and Digital Services Platform"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <span className="absolute right-3 bottom-3 rounded-full border border-white/15 bg-[#050814]/80 px-3 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
                  {ui.freelance.replaceableNote}
                </span>
              </div>

              <div className="p-6 sm:p-8 lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                  <Users className="h-3.5 w-3.5" />
                  {tr(FREELANCING_SECTION.scholarDesk.badge)}
                </span>

                <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
                  {ui.freelance.scholarTitle}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                  {tr(FREELANCING_SECTION.scholarDesk.description)}
                </p>

                <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
                  {tr(FREELANCING_SECTION.scholarDesk.note)}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={FREELANCING_SECTION.scholarDesk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-[#050814] transition hover:brightness-110"
                  >
                    <span>{ui.freelance.visitScholarDesk}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <Link
                    href="/booking/freelance"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                  >
                    <span>{ui.freelance.requestServiceCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </TiltSpotlightCard>
        </motion.div>

        {/* 4. Demonstrated Professional Skills */}
        <div className="glass-panel mt-8 rounded-2xl p-6 sm:p-7">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
            {ui.freelance.skillsTitle}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {FREELANCING_SECTION.demonstratedSkills.map((skill) => (
              <span
                key={skill.en}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-4 py-2 text-xs font-medium text-[var(--text-heading)]"
              >
                {tr(skill)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
