"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, FolderKanban } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

export default function NotFound() {
  const { ui } = useLocale();

  return (
    <section className="flex min-h-[78vh] items-center justify-center px-4 pt-24 pb-16">
      <div className="w-full max-w-lg rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center sm:p-10">
        <p className="font-mono text-sm font-medium text-[var(--accent-primary)]">
          {ui.notFound.code}
        </p>

        <h1 className="mt-2 font-sans text-2xl font-semibold tracking-[-0.03em] text-[var(--text-heading)] sm:text-3xl">
          {ui.notFound.title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
          {ui.notFound.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{ui.notFound.goHome}</span>
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)]"
          >
            <FolderKanban className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            <span>{ui.notFound.goProjects}</span>
          </Link>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            <span>{ui.notFound.goBlog}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
