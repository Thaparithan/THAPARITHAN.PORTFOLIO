"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Clock, Sparkles } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltSpotlightCard } from "@/components/ui/TiltSpotlightCard";
import { formatDate } from "@/lib/utils";
import type { BlogPostMeta } from "@/types/portfolio";

export function BlogPreviewSection({ posts }: { posts: BlogPostMeta[] }) {
  const { locale, ui } = useLocale();

  // Strictly match current site language (EN shows English articles; தமிழ் shows Tamil articles)
  const featured = useMemo(() => {
    const matching = posts.filter((p) => p.language === locale);
    const pool = matching.length > 0 ? matching : posts;
    return pool.slice(0, 3);
  }, [posts, locale]);

  return (
    <section id="blog" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={ui.blog.eyebrow}
            title={ui.blog.heading}
            subtitle={ui.blog.subtitle}
            accent="violet"
            className="mb-6 md:mb-12"
          />

          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition hover:border-cyan-400/50 hover:text-[#00E5FF] md:mb-14"
          >
            <BookOpen className="h-4 w-4" />
            <span>{ui.blog.viewAll}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((post, idx) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <TiltSpotlightCard
                  accent={post.language === "ta" ? "emerald" : "violet"}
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

                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[var(--text-heading)] transition group-hover:text-[#00E5FF]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-body)]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(post.date, locale)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#00E5FF]" />
                        {post.readingTimeMinutes} {ui.blog.minRead}
                      </span>
                    </div>
                  </div>
                </TiltSpotlightCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
