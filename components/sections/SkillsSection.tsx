"use client";

import React, { useState } from "react";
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

export function SkillsSection() {
  const { locale, ui, tr } = useLocale();
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.skills.eyebrow}
          title={ui.skills.heading}
          subtitle={ui.skills.subtitle}
        />

        {/* Core Production Stack */}
        <div className="mb-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-[var(--text-heading)]">
              {locale === "ta" ? "முதன்மை தொழில்நுட்ப அடுக்கு" : "Core Stack"}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {locale === "ta"
                ? "நடைமுறைத் திட்டங்களில் அன்றாடம் பயன்படுத்தப்படுபவை"
                : "Primary daily engineering tools"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CORE_PRODUCTION_STACK.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5 transition-colors hover:border-[var(--border-glow)]"
              >
                <TechIcon iconKey={item.iconKey} />
                <span className="truncate text-xs font-medium text-[var(--text-heading)]">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedId("all")}
            className={cn(
              "min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
              selectedId === "all"
                ? "border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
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
                "min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
                selectedId === category.id
                  ? "border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
              )}
            >
              {tr(category.title)}
            </button>
          ))}
        </div>

        {/* Domain Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {visibleCategories.map((category, idx) => (
            <div
              key={category.id}
              className={cn(
                visibleCategories.length === 1 && "md:col-span-2",
                selectedId === "all" &&
                  idx === SKILL_CATEGORIES.length - 1 &&
                  SKILL_CATEGORIES.length % 2 === 1 &&
                  "md:col-span-2"
              )}
            >
              <TiltSpotlightCard className="h-full p-6">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                  {tr(category.title)}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-body)]">{tr(category.subtitle)}</p>

                <div
                  className={cn(
                    "mt-5 grid gap-2.5",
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
                      className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 transition-colors hover:border-[var(--border-glow)]"
                    >
                      <TechIcon iconKey={skill.iconKey} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-snug text-[var(--text-heading)]">
                          {skill.name}
                        </p>
                        {skill.tag && (
                          <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                            {tr(skill.tag)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </TiltSpotlightCard>
            </div>
          ))}
        </div>

        <p className="mt-5 font-mono text-xs text-[var(--text-muted)]">{ui.skills.verifiedNote}</p>
      </div>
    </section>
  );
}
