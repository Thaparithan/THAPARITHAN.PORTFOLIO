"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  GitBranch,
  Layers,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { PROJECT_CATEGORIES, TOP_THREE_SLUGS } from "@/data/projects";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { GitHubBrandIcon } from "@/components/ui/SocialIcons";
import { cn, formatDate } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: Project[];
  liveSynced: boolean;
  syncedAt: string | null;
}

export function ProjectsSection({ projects, liveSynced, syncedAt }: ProjectsSectionProps) {
  const { locale, ui, tr } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All Projects");

  // Top 3 front-and-center signature highlights: Z-EXAM, Z Scan: PDF Maker, Scholar Desk
  const topThreeProjects = useMemo(() => {
    const ordered: Project[] = [];
    for (const slug of TOP_THREE_SLUGS) {
      const found = projects.find((p) => p.slug === slug);
      if (found) ordered.push(found);
    }
    return ordered;
  }, [projects]);

  const showTopThreeShowcase = selectedCategory === "All Projects" && topThreeProjects.length > 0;

  const gridProjects = useMemo(() => {
    if (selectedCategory === "All Projects") {
      const topSet = new Set<string>(TOP_THREE_SLUGS);
      return projects.filter((p) => !topSet.has(p.slug));
    }
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={ui.projects.eyebrow}
            title={ui.projects.heading}
            subtitle={ui.projects.subtitle}
            className="mb-6 lg:mb-10"
          />

          {/* Automatic + Manual GitHub Sync Indicator */}
          <div className="mb-8 inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-[11px] text-[var(--text-body)] lg:mb-12">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                liveSynced ? "bg-[#10B981]" : "bg-[#00E5FF]"
              )}
            />
            <span>
              {liveSynced ? ui.projects.syncStatusLive : ui.projects.syncStatusFallback}
            </span>
            {liveSynced && syncedAt && (
              <span className="hidden text-[var(--text-muted)] sm:inline">
                · {formatDate(syncedAt, locale)}
              </span>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "All Projects"
                ? projects.length
                : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition",
                  active
                    ? "border-cyan-400 bg-[#00E5FF] font-semibold text-[#050814]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-cyan-400/40 hover:text-[var(--text-heading)]"
                )}
              >
                <span>{ui.projects.categories[category]}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                    active ? "bg-[#050814]/15 text-[#050814]" : "bg-white/5 text-[var(--text-muted)]"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TOP 3 PRIMARY FLAGSHIP VENTURE SHOWCASE: 01 Z-EXAM · 02 Z Scan · 03 Scholar Desk */}
        {showTopThreeShowcase && (
          <div className="mb-14">
            <div className="mb-5 flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#00E5FF]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#0095B3] dark:text-[#00E5FF]">
                {ui.projects.topThreeTitle}
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {topThreeProjects.map((project, idx) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <TiltSpotlightCard
                    accent={idx === 0 ? "cyan" : idx === 1 ? "emerald" : "violet"}
                    maxTilt={4.5}
                    className="studio-card-rim group flex h-full flex-col overflow-hidden"
                  >
                    {/* Visual Header with Numbered Venture Badge */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#050814]">
                      <Image
                        src={project.screenshot}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                        priority={idx === 0}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/80 via-[#050814]/10 to-[#050814]/45" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/50 bg-[#050814]/85 font-mono text-xs font-bold text-[#00E5FF] backdrop-blur-md">
                          0{idx + 1}
                        </span>
                        <span className="rounded-full border border-white/15 bg-[#050814]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
                          {project.isCollaborative
                            ? ui.projects.collaborativeBadge
                            : ui.projects.featuredBadge}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          {ui.projects.categories[project.category]}
                        </span>
                        <h3 className="mt-1.5 font-syne text-2xl font-extrabold tracking-tight text-[var(--text-heading)] transition group-hover:text-[#00E5FF]">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs font-medium text-[#0095B3] dark:text-[#00E5FF]">
                          {tr(project.tagline)}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
                          {tr(project.description)}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 px-2.5 py-1 font-mono text-[10px] text-[var(--text-heading)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6">
                        {project.githubMeta && (
                          <div className="mb-4 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                            {project.githubMeta.language && (
                              <span className="inline-flex items-center gap-1">
                                <GitBranch className="h-3 w-3 text-[#00E5FF]" />
                                {project.githubMeta.language}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3 text-amber-400" />
                              {project.githubMeta.stars}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatDate(project.githubMeta.updatedAt, locale)}
                            </span>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-4 py-2 font-mono text-[11px] font-bold text-[#050814] transition hover:brightness-110"
                          >
                            <span>{ui.projects.viewDetails}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>

                          <div className="flex items-center gap-2">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                              >
                                <GitHubBrandIcon className="h-3.5 w-3.5" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-500/25 dark:text-emerald-300"
                              >
                                <span>{ui.projects.liveDemo}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltSpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Secondary Label when viewing All Projects */}
        {showTopThreeShowcase && gridProjects.length > 0 && (
          <div className="mb-5 flex items-center gap-2.5 border-t border-[var(--border-subtle)] pt-10">
            <Layers className="h-4 w-4 text-[#A78BFA]" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
              {ui.projects.moreProjectsTitle}
            </span>
          </div>
        )}

        {/* Remaining Projects Grid */}
        {gridProjects.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
            {ui.projects.noProjectsFound}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.25) }}
              >
                <TiltSpotlightCard
                  accent={
                    project.category === "Android Applications"
                      ? "emerald"
                      : project.category === "AI & Software Tools"
                        ? "violet"
                        : "cyan"
                  }
                  className="group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#050814]">
                    <Image
                      src={project.screenshot}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/80 via-[#050814]/10 to-[#050814]/45" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full border border-white/15 bg-[#050814]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-300 backdrop-blur-md">
                        {ui.projects.categories[project.category]}
                      </span>
                      {project.isZSeries && (
                        <span className="rounded-full border border-violet-400/40 bg-violet-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-violet-200 backdrop-blur-md">
                          {ui.projects.zSeriesBadge}
                        </span>
                      )}
                      {project.isCollaborative && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-200 backdrop-blur-md">
                          <Users className="h-3 w-3" />
                          {ui.projects.collaborativeBadge}
                        </span>
                      )}
                      {project.origin === "github" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur-md">
                          <Layers className="h-3 w-3" />
                          {ui.projects.githubLiveBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-heading)] transition group-hover:text-[#00E5FF]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-[#0095B3] dark:text-[#00E5FF]">
                        {tr(project.tagline)}
                      </p>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-body)]">
                        {tr(project.description)}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 px-2.5 py-1 font-mono text-[10px] text-[var(--text-body)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      {project.githubMeta && (
                        <div className="mb-4 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                          {project.githubMeta.language && <span>{project.githubMeta.language}</span>}
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 text-amber-400" />
                            {project.githubMeta.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDate(project.githubMeta.updatedAt, locale)}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0095B3] transition hover:underline dark:text-[#00E5FF]"
                        >
                          <span>{ui.projects.viewDetails}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub`}
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                            >
                              <GitHubBrandIcon className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                            >
                              <span>{ui.projects.liveDemo}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
