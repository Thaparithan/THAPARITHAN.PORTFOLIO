"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileImage,
  GitBranch,
  Layers,
  ShieldAlert,
  Sparkles,
  Star,
  Wrench,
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
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0095B3] transition hover:underline dark:text-[#00E5FF]"
      >
        <ArrowLeft className="h-4 w-4" />
        {ui.projects.backToProjects}
      </Link>

      {/* Header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#0095B3] dark:text-[#00E5FF]">
            {ui.projects.categories[project.category]}
          </span>
          {project.isZSeries && (
            <span className="rounded-full border border-violet-500/35 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
              {ui.projects.zSeriesBadge}
            </span>
          )}
          {project.isCollaborative && (
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              {ui.projects.collaborativeBadge}
            </span>
          )}
          {project.platformBadges?.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-heading)]"
            >
              {badge}
            </span>
          ))}
        </div>

        <h1 className="mt-4 font-syne text-3xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 font-display text-lg font-medium text-[#0095B3] dark:text-[#00E5FF] sm:text-xl">
          {tr(project.tagline)}
        </p>

        {/* Action & Live GitHub Metadata Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-subtle)] py-4">
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-[#050814] transition hover:brightness-110"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icons/github-dark.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span>{ui.projects.githubRepo}</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-5 py-2.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/25 dark:text-emerald-300"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{ui.projects.liveDemo}</span>
              </a>
            )}
          </div>

          {project.githubMeta && (
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--text-muted)]">
              {project.githubMeta.language && (
                <span className="inline-flex items-center gap-1.5">
                  <GitBranch className="h-3.5 w-3.5 text-[#00E5FF]" />
                  {project.githubMeta.language}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 text-amber-400" />
                {project.githubMeta.stars} {ui.projects.starsLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#10B981]" />
                {ui.projects.updatedLabel}: {formatDate(project.githubMeta.updatedAt, locale)}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Hero Visual */}
      <div className="glass-panel mt-8 overflow-hidden rounded-2xl p-2">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#050814]">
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

      {/* Technologies */}
      <div className="mt-8 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-heading)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Detailed Case Study Body */}
      <div className="mt-10 space-y-8">
        <section className="glass-panel rounded-2xl p-6 sm:p-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
            {labels.overview}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-body)]">
            {project.caseStudy ? tr(project.caseStudy.overview) : tr(project.description)}
          </p>
        </section>

        {project.caseStudy && (
          <>
            <div className="grid gap-6 md:grid-cols-2">
              <section className="glass-panel rounded-2xl p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA]">
                  <ShieldAlert className="h-4 w-4" />
                  {labels.problem}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                  {tr(project.caseStudy.problem)}
                </p>
              </section>

              <section className="glass-panel rounded-2xl p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981]">
                  <Sparkles className="h-4 w-4" />
                  {labels.objectives}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-body)]">
                  {project.caseStudy.objectives.map((obj) => (
                    <li key={obj.en} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{tr(obj)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="glass-panel rounded-2xl p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                <Layers className="h-4 w-4" />
                {labels.features}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.caseStudy.features.map((feat) => (
                  <div
                    key={feat.en}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-4 text-sm text-[var(--text-body)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                    <span>{tr(feat)}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Tech Stack Breakdown */}
            <section className="glass-panel rounded-2xl p-6 sm:p-8">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA]">
                {labels.techStack}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.caseStudy.techStack.map((group) => (
                  <div
                    key={group.layer}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {group.layer}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-[var(--text-heading)]"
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
            <section className="glass-panel rounded-2xl p-6 sm:p-8">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                {labels.process}
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {project.caseStudy.developmentProcess.map((step, idx) => (
                  <div
                    key={step.phase.en}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 p-5"
                  >
                    <span className="font-mono text-xs font-bold text-[#00E5FF]">0{idx + 1}</span>
                    <h3 className="mt-2 font-display text-base font-bold text-[var(--text-heading)]">
                      {tr(step.phase)}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--text-body)]">{tr(step.summary)}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Authentic Project Deliverables Gallery (Real Dashboards, Posters, UML, Admin UI) */}
            {project.deliverables && project.deliverables.length > 0 && (
              <section className="glass-panel rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0095B3] dark:text-[#00E5FF]">
                    <FileImage className="h-4 w-4" />
                    {locale === "ta"
                      ? "உண்மையான திட்ட ஆவணங்கள் & காட்சி ஆதாரங்கள்"
                      : "Authentic Project Deliverables & Visual Proofs"}
                  </h2>
                </div>

                <div className="mt-5 space-y-6">
                  {project.deliverables.map((item) => (
                    <div
                      key={item.src}
                      className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-3.5">
                        <div>
                          <h3 className="font-display text-base font-bold text-[var(--text-heading)]">
                            {tr(item.title)}
                          </h3>
                          <p className="mt-0.5 text-xs text-[var(--text-body)]">
                            {tr(item.caption)}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={item.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{locale === "ta" ? "முழு அளவில் பார்" : "Open Full Size"}</span>
                          </a>
                          {item.pdfUrl && (
                            <a
                              href={item.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-4 py-1.5 font-mono text-[11px] font-bold text-[#050814] transition hover:brightness-110"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>{locale === "ta" ? "A3 சுவரொட்டி PDF" : "Download Poster PDF"}</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="bg-[#050814]/80 p-3 sm:p-5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.src}
                          alt={item.title.en}
                          width={1400}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="mx-auto max-h-[680px] h-auto w-auto rounded-xl border border-white/10 object-contain shadow-2xl"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Challenges & Solutions */}
            <div className="grid gap-6 md:grid-cols-2">
              <section className="glass-panel rounded-2xl p-6 sm:p-7">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">
                  {labels.challenges}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-body)]">
                  {project.caseStudy.challenges.map((c) => (
                    <li
                      key={c.en}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 p-3.5"
                    >
                      {tr(c)}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="glass-panel rounded-2xl p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#059669] dark:text-[#10B981]">
                  <Wrench className="h-4 w-4" />
                  {labels.solutions}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-body)]">
                  {project.caseStudy.solutions.map((s) => (
                    <li
                      key={s.en}
                      className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5"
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
