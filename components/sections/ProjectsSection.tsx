"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  GitBranch,
  Star,
} from "lucide-react";
import { PROJECT_CATEGORIES, TOP_THREE_SLUGS } from "@/data/projects";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { GitHubBrandIcon } from "@/components/ui/SocialIcons";
import { cn, formatDate } from "@/lib/utils";
import type { ProjectCardSummary, ProjectCategory } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectCardSummary[];
  liveSynced?: boolean;
  syncedAt?: string | null;
}

const DEFAULT_SECONDARY_VISIBLE = 5;

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { locale, ui, tr } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All Projects");
  const [showAllArchive, setShowAllArchive] = useState(false);

  const topThreeProjects = useMemo(() => {
    const ordered: ProjectCardSummary[] = [];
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

  const visibleGridProjects = useMemo(() => {
    if (selectedCategory !== "All Projects" || showAllArchive) {
      return gridProjects;
    }
    return gridProjects.slice(0, DEFAULT_SECONDARY_VISIBLE);
  }, [gridProjects, selectedCategory, showAllArchive]);

  const hiddenCount =
    selectedCategory === "All Projects" && !showAllArchive
      ? Math.max(0, gridProjects.length - DEFAULT_SECONDARY_VISIBLE)
      : 0;

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.projects.eyebrow}
          title={ui.projects.heading}
          subtitle={ui.projects.subtitle}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={locale === "ta" ? "திட்ட வகைகள்" : "Project categories"}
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
                aria-controls="projects-panel"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "inline-flex min-h-[36px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:border-[var(--border-glow)] hover:text-[var(--text-heading)]"
                )}
              >
                <span>{ui.projects.categories[category]}</span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    active ? "opacity-75" : "text-[var(--text-muted)]"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div id="projects-panel" role="tabpanel">
          {/* Top 3 Flagship Projects */}
          {showTopThreeShowcase && (
            <div className="mb-12">
              <p className="mb-4 font-mono text-xs text-[var(--text-muted)]">
                {ui.projects.topThreeTitle}
              </p>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {topThreeProjects.map((project, index) => (
                  <TiltSpotlightCard
                    key={project.slug}
                    className="group flex h-full flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                      <Image
                        src={project.screenshot}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        priority={index === 0}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                          <span>{ui.projects.categories[project.category]}</span>
                          {project.isZSeries && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{ui.projects.zSeriesBadge}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                          {tr(project.tagline)}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
                          {tr(project.description)}
                        </p>

                        {project.proofHighlight && (
                          <p className="mt-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-heading)]">
                            {tr(project.proofHighlight)}
                          </p>
                        )}

                        {/* Max 4 core tech tags on flagship card face */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-body)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5">
                        {project.githubMeta && (
                          <div className="mb-3.5 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                            {project.githubMeta.language && (
                              <span className="inline-flex items-center gap-1">
                                <GitBranch className="h-3 w-3" />
                                {project.githubMeta.language}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3" />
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
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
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
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--text-body)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-heading)]"
                              >
                                <GitHubBrandIcon className="h-3.5 w-3.5" />
                                <span>{ui.projects.githubRepo}</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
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
                ))}
              </div>
            </div>
          )}

          {/* Secondary Section Label */}
          {showTopThreeShowcase && visibleGridProjects.length > 0 && (
            <div className="mb-4 border-t border-[var(--border-subtle)] pt-8">
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {ui.projects.moreProjectsTitle}
              </p>
            </div>
          )}

          {/* Secondary / Filtered Grid */}
          {visibleGridProjects.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center text-sm text-[var(--text-muted)]">
              {ui.projects.noProjectsFound}
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleGridProjects.map((project) => (
                <TiltSpotlightCard
                  key={project.slug}
                  className="group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <Image
                      src={project.screenshot}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <span>{ui.projects.categories[project.category]}</span>
                        {project.isCollaborative && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{ui.projects.collaborativeBadge}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-1.5 text-base font-semibold tracking-[-0.02em] text-[var(--text-heading)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {tr(project.tagline)}
                      </p>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-body)]">
                        {tr(project.description)}
                      </p>

                      {project.proofHighlight && (
                        <p className="mt-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-heading)]">
                          {tr(project.proofHighlight)}
                        </p>
                      )}

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-body)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      {project.githubMeta && (
                        <div className="mb-3 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {project.githubMeta.language && <span>{project.githubMeta.language}</span>}
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {project.githubMeta.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDate(project.githubMeta.updatedAt, locale)}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex min-h-[34px] items-center gap-1 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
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
                              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-body)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-heading)]"
                            >
                              <GitHubBrandIcon className="h-3.5 w-3.5" />
                              <span>{ui.projects.githubRepo}</span>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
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
              ))}
            </div>
          )}

          {/* Expand / Collapse Remaining Projects */}
          {selectedCategory === "All Projects" && gridProjects.length > DEFAULT_SECONDARY_VISIBLE && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllArchive((prev) => !prev)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)]"
              >
                {showAllArchive ? (
                  <>
                    <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
                    <span>
                      {locale === "ta"
                        ? "கூடுதல் திட்டங்களைச் சுருக்கு"
                        : "Show Featured Projects Only"}
                    </span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
                    <span>
                      {locale === "ta"
                        ? `மேலும் ${hiddenCount} திட்டங்களைப் பார்க்க (மொத்தம் ${projects.length})`
                        : `View ${hiddenCount} More Projects (${projects.length} Total)`}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
