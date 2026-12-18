"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_CATEGORY_LABELS } from "@/data/i18n";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { formatDate } from "@/lib/utils";
import type { BlogPostMeta } from "@/types/portfolio";

export function BlogPreviewSection({ posts }: { posts: BlogPostMeta[] }) {
  const { locale, ui } = useLocale();

  const featured = useMemo(() => {
    const matching = posts.filter((p) => p.language === locale);
    const pool = matching.length > 0 ? matching : posts;
    return pool.slice(0, 3);
  }, [posts, locale]);

  return (
    <section
      id="blog"
      className="relative border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={ui.blog.eyebrow}
            title={ui.blog.heading}
            subtitle={ui.blog.subtitle}
            className="mb-4 md:mb-10"
          />

          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-heading)] transition-colors hover:bg-[var(--bg-secondary)] md:mb-10"
          >
            <span>{ui.blog.viewAll}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block h-full min-w-0">
              <TiltSpotlightCard className="group flex h-full flex-col justify-between p-4 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-primary)]">
                      {BLOG_CATEGORY_LABELS[locale][post.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.language === "ta" ? "தமிழ்" : "EN"}</span>
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold leading-snug tracking-[-0.02em] text-[var(--text-heading)] transition-colors group-hover:text-[var(--accent-primary)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-body)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.date, locale)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {post.readingTimeMinutes} {ui.blog.minRead}
                    </span>
                  </div>
                </div>
              </TiltSpotlightCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
