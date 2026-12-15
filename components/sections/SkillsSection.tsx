"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

const CORE_PRODUCTION_STACK = [
  { name: "TypeScript", iconKey: "typescript" },
  { name: "React", iconKey: "react" },
  { name: "Next.js", iconKey: "nextjs" },
  { name: "Kotlin", iconKey: "kotlin" },
  { name: "Jetpack Compose", iconKey: "compose" },
  { name: "Python", iconKey: "python" },
  { name: "FastAPI", iconKey: "fastapi" },
  { name: "Node.js", iconKey: "nodejs" },
  { name: "Supabase", iconKey: "supabase" },
  { name: "Firebase", iconKey: "firebase" },
  { name: "Power BI", iconKey: "powerbi" },
  { name: "Docker", iconKey: "docker" },
];

const ACCENT_RING = {
  cyan: "border-cyan-500/30 text-[#0095B3] dark:text-[#00E5FF] bg-cyan-500/10",
  violet: "border-violet-500/30 text-[#6D28D9] dark:text-[#A78BFA] bg-violet-500/10",
  emerald: "border-emerald-500/30 text-[#059669] dark:text-[#10B981] bg-emerald-500/10",
};

export function SkillsSection() {
  const { locale, ui, tr } = useLocale();
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.skills.eyebrow}
          title={ui.skills.heading}
          subtitle={ui.skills.subtitle}
          accent="violet"
        />

        {/* Core Production Stack Spotlight (Top 12 Primary Tools for Fast Recruiter Scanning) */}
        <div className="glass-panel studio-card-rim mb-10 rounded-2xl p-5 sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
              <Sparkles className="h-4 w-4" />
              {locale === "ta"
                ? "முதன்மை தயாரிப்பு தொழில்நுட்ப அடுக்கு (Core Stack)"
                : "Core Production Stack — Primary Daily Tools"}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {locale === "ta"
                ? "நேரடி ZYNOR திட்டங்களில் நிரூபிக்கப்பட்டவை"
                : "Shipped in live ZYNOR & full-stack builds"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CORE_PRODUCTION_STACK.map((item) => (
              <div
                key={item.name}
                className="group flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 p-2.5 transition hover:border-cyan-400/45"
              >
                <TechIcon iconKey={item.iconKey} />
                <span className="truncate text-xs font-semibold text-[var(--text-heading)]">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Category Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedId("all")}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-xs font-semibold transition",
              selectedId === "all"
                ? "border-cyan-400 bg-[#00E5FF] text-[#050814]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-cyan-400/40 hover:text-[var(--text-heading)]"
            )}
          >
            {ui.skills.allAreas}
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedId(category.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium transition",
                selectedId === category.id
                  ? "border-cyan-400 bg-[#00E5FF] font-semibold text-[#050814]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-cyan-400/40 hover:text-[var(--text-heading)]"
              )}
            >
              {tr(category.title)}
            </button>
          ))}
        </div>

        {/* Interactive Technology Category Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={cn(
                visibleCategories.length === 1 && "md:col-span-2",
                selectedId === "all" &&
                  idx === SKILL_CATEGORIES.length - 1 &&
                  SKILL_CATEGORIES.length % 2 === 1 &&
                  "md:col-span-2"
              )}
            >
              <TiltSpotlightCard accent={category.accent} className="h-full p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span
                      className={cn(
                        "inline-block rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em]",
                        ACCENT_RING[category.accent]
                      )}
                    >
                      0{SKILL_CATEGORIES.findIndex((c) => c.id === category.id) + 1} · DOMAIN
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-heading)]">
                      {tr(category.title)}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-body)]">
                      {tr(category.subtitle)}
                    </p>
                  </div>
                </div>

                {/* Technology Nodes — full readable labels, zero truncation */}
                <div
                  className={cn(
                    "mt-6 grid gap-3",
                    visibleCategories.length === 1 ||
                      (selectedId === "all" &&
                        idx === SKILL_CATEGORIES.length - 1 &&
                        SKILL_CATEGORIES.length % 2 === 1)
                      ? "sm:grid-cols-2 lg:grid-cols-3"
                      : "sm:grid-cols-2"
                  )}
                >
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-3.5 transition hover:border-cyan-400/40 hover:bg-[var(--bg-primary)]/75"
                    >
                      <TechIcon iconKey={skill.iconKey} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug text-[var(--text-heading)]">
                          {skill.name}
                        </p>
                        {skill.tag && (
                          <p className="mt-0.5 font-mono text-[10px] text-[#0095B3] dark:text-[#00E5FF]">
                            {tr(skill.tag)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
          <span>{ui.skills.verifiedNote}</span>
        </div>
      </div>
    </section>
  );
}
