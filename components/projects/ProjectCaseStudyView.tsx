"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Clock,
  Download,
  ExternalLink,
  FileImage,
  GitBranch,
  Star,
} from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { formatDate } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

export function ProjectCaseStudyView({ project }: { project: Project }) {
  const { locale, ui, tr } = useLocale();
  const labels = ui.projects.caseStudyLabels;

  return (
    <article className="mx-auto max-w-5xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{ui.projects.backToProjects}</span>
      </Link>

      {/* Header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
          <span className="text-[var(--accent-primary)]">
            {ui.projects.categories[project.category]}
          </span>
          {project.isZSeries && (
            <>
              <span aria-hidden="true">·</span>
              <span>{ui.projects.zSeriesBadge}</span>
            </>
          )}
          {project.isCollaborative && (
            <>
              <span aria-hidden="true">·</span>
              <span>{ui.projects.collaborativeBadge}</span>
            </>
          )}
          {project.platformBadges?.map((badge) => (
            <span
              key={badge}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] text-[var(--text-body)]"
            >
              {badge}
            </span>
          ))}
        </div>

        <h1 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base text-[var(--text-body)] sm:text-lg">
          {tr(project.tagline)}
        </p>

        {/* Action & Live GitHub Metadata Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-subtle)] py-4">
          <div className="flex flex-wrap gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>{ui.projects.githubRepo}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)]"
              >
                <span>{ui.projects.liveDemo}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              </a>
            )}
          </div>

          {project.githubMeta && (
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--text-muted)]">
              {project.githubMeta.language && (
                <span className="inline-flex items-center gap-1.5">
                  <GitBranch className="h-3.5 w-3.5" />
                  {project.githubMeta.language}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5" />
                {project.githubMeta.stars} {ui.projects.starsLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {ui.projects.updatedLabel}: {formatDate(project.githubMeta.updatedAt, locale)}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Hero Visual */}
      <div className="mt-8 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--bg-secondary)]">
          <Image
            src={project.screenshot}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Full Technology Stack Tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-heading)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Case Study Sections */}
      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
          <h2 className="font-mono text-xs font-medium text-[var(--accent-primary)]">
            {labels.overview}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
            {project.caseStudy ? tr(project.caseStudy.overview) : tr(project.description)}
          </p>
        </section>

        {project.caseStudy && (
          <>
            <div className="grid gap-6 md:grid-cols-2">
              <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <h2 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                  {labels.problem}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                  {tr(project.caseStudy.problem)}
                </p>
              </section>

              <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <h2 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                  {labels.objectives}
                </h2>
                <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-body)]">
                  {project.caseStudy.objectives.map((obj) => (
                    <li key={obj.en} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                      <span>{tr(obj)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <h2 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                {labels.features}
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {project.caseStudy.features.map((feat) => (
                  <div
                    key={feat.en}
                    className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5 text-sm text-[var(--text-body)]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                    <span>{tr(feat)}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Tech Stack Breakdown */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <h2 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                {labels.techStack}
              </h2>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {project.caseStudy.techStack.map((group) => (
                  <div
                    key={group.layer}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4"
                  >
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">{group.layer}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-xs text-[var(--text-heading)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Development Process */}
            <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
              <h2 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                {labels.process}
              </h2>
              <div className="mt-4 grid gap-3.5 md:grid-cols-3">
                {project.caseStudy.developmentProcess.map((step, idx) => (
                  <div
                    key={step.phase.en}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4"
                  >
                    <span className="font-mono text-xs text-[var(--accent-primary)]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1.5 text-sm font-semibold text-[var(--text-heading)]">
                      {tr(step.phase)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-body)]">
                      {tr(step.summary)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Project Deliverables Gallery */}
            {project.deliverables && project.deliverables.length > 0 && (
              <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent-primary)]">
                  <FileImage className="h-3.5 w-3.5" />
                  <span>
                    {locale === "ta"
                      ? "திட்ட ஆவணங்கள் & காட்சி ஆதாரங்கள்"
                      : "Project Deliverables & Visual Proofs"}
                  </span>
                </h2>

                <div className="mt-5 space-y-5">
                  {project.deliverables.map((item) => (
                    <div
                      key={item.src}
                      className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
                        <div>
                          <h3 className="text-sm font-semibold text-[var(--text-heading)]">
                            {tr(item.title)}
                          </h3>
                          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                            {tr(item.caption)}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={item.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-heading)] transition-colors hover:border-[var(--border-glow)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{locale === "ta" ? "முழு அளவு" : "Open Full Size"}</span>
                          </a>
                          {item.pdfUrl && (
                            <a
                              href={item.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>
                                {locale === "ta" ? "A3 சுவரொட்டி PDF" : "Download Poster PDF"}
                              </span>
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="bg-zinc-950 p-3 sm:p-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.src}
                          alt={item.title.en}
                          width={1400}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="mx-auto max-h-[660px] h-auto w-auto rounded-lg border border-white/10 object-contain"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Challenges & Solutions */}
            <div className="grid gap-6 md:grid-cols-2">
              <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <h2 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                  {labels.challenges}
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--text-body)]">
                  {project.caseStudy.challenges.map((c) => (
                    <li
                      key={c.en}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5"
                    >
                      {tr(c)}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <h2 className="font-mono text-xs font-medium text-[var(--text-muted)]">
                  {labels.solutions}
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--text-body)]">
                  {project.caseStudy.solutions.map((s) => (
                    <li
                      key={s.en}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5"
                    >
                      {tr(s)}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
