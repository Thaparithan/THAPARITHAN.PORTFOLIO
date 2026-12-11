"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, FolderKanban, Terminal } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

export default function NotFound() {
  const { ui } = useLocale();

  return (
    <section className="flex min-h-[82vh] items-center justify-center px-4 pt-24 pb-16">
      <div className="glass-panel max-w-xl rounded-3xl p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/35 bg-cyan-500/10 text-[#00E5FF]">
          <Terminal className="h-7 w-7" />
        </div>

        <p className="mt-6 font-mono text-6xl font-extrabold tracking-tight text-gradient-cyan sm:text-7xl">
          {ui.notFound.code}
        </p>

        <h1 className="mt-3 font-display text-2xl font-bold text-[var(--text-heading)] sm:text-3xl">
          {ui.notFound.title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
          {ui.notFound.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-[#050814] transition hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{ui.notFound.goHome}</span>
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50"
          >
            <FolderKanban className="h-4 w-4 text-[#00E5FF]" />
            <span>{ui.notFound.goProjects}</span>
          </Link>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-violet-400/50"
          >
            <BookOpen className="h-4 w-4 text-[#A78BFA]" />
            <span>{ui.notFound.goBlog}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
