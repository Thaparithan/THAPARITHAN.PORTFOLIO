"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, Sparkles, Tag } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { cn, formatDate } from "@/lib/utils";
import type { BlogCategory, BlogPostMeta, Locale } from "@/types/portfolio";

const CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Software Engineering",
  "AI",
  "Data Science",
  "Android Development",
  "Web Development",
  "Cybersecurity",
  "Technology Tutorials",
  "Programming",
  "Education",
  "Entrepreneurship",
];

export function BlogListClient({ posts }: { posts: BlogPostMeta[] }) {
  const { locale, ui } = useLocale();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [selectedLang, setSelectedLang] = useState<"all" | Locale>(locale);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    setSelectedLang(locale);
  }, [locale]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== "All" && post.category !== selectedCategory) return false;
      if (selectedLang !== "all" && post.language !== selectedLang) return false;
      if (selectedTag && !post.tags.includes(selectedTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, search, selectedCategory, selectedLang, selectedTag]);

  return (
    <div>
      {/* Search + Language Filter */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={ui.blog.searchPlaceholder}
              aria-label={ui.blog.searchPlaceholder}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-2.5 pr-4 pl-10 text-sm text-[var(--text-heading)] placeholder:text-[var(--text-muted)] focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          <div className="inline-flex shrink-0 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-1">
            {(
              [
                { id: "all", label: ui.blog.allLanguages },
                { id: "en", label: "English" },
                { id: "ta", label: "தமிழ்" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedLang(opt.id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                  selectedLang === opt.id
                    ? "bg-[#00E5FF] text-[#050814]"
                    : "text-[var(--text-body)] hover:text-[var(--text-heading)]"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                selectedCategory === cat
                  ? "border-cyan-400 bg-[#00E5FF] font-semibold text-[#050814]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 text-[var(--text-body)] hover:border-cyan-400/40 hover:text-[var(--text-heading)]"
              )}
            >
              {cat === "All" ? ui.blog.allCategories : cat}
            </button>
          ))}
        </div>

        {/* Tag Filter Row */}
        {allTags.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3">
            <Tag className="mr-1 h-3.5 w-3.5 text-[var(--text-muted)]" />
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag((prev) => (prev === tag ? null : tag))}
                className={cn(
                  "min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs transition",
                  selectedTag === tag
                    ? "border-violet-400 bg-violet-500/25 text-[var(--text-heading)]"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                )}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel mt-8 rounded-2xl p-12 text-center text-sm text-[var(--text-muted)]">
          {ui.blog.noResults}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block h-full">
              <TiltSpotlightCard
                accent={post.language === "ta" ? "emerald" : "cyan"}
                className="group flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-violet-500/35 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
                      {post.category}
                    </span>
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0095B3] dark:text-[#00E5FF]">
                      {post.language === "ta" ? "தமிழ்" : "EN"}
                    </span>
                    {post.featured && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-500">
                        <Sparkles className="h-3 w-3" />
                        {ui.blog.featured}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[var(--text-heading)] transition group-hover:text-[#00E5FF]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(post.date, locale)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#00E5FF]" />
                        {post.readingTimeMinutes} {ui.blog.minRead}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#00E5FF] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </TiltSpotlightCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
