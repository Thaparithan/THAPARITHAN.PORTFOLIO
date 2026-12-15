import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getAllBlogSlugs, getBlogPostBySlug } from "@/lib/blog";
import { formatDate, getSiteUrl } from "@/lib/utils";
import { ArticleShareBar } from "@/components/blog/ArticleShareBar";

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: articleUrl,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`${siteUrl}/opengraph-image`],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: post.language === "ta" ? "ta" : "en",
    author: {
      "@type": "Person",
      name: post.author,
      url: siteUrl,
    },
    mainEntityOfPage: articleUrl,
    keywords: post.tags.join(", "),
  };

  return (
    <article
      lang={post.language}
      className="mx-auto max-w-4xl px-4 pt-28 pb-24 sm:px-6 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0095B3] hover:underline dark:text-[#00E5FF]"
      >
        <ArrowLeft className="h-4 w-4" />
        {post.language === "ta"
          ? "அனைத்து கட்டுரைகளுக்கும் திரும்புக"
          : "Back to All Articles"}
      </Link>

      <header className="mt-6 border-b border-[var(--border-subtle)] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-violet-500/35 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#6D28D9] dark:text-[#A78BFA]">
            {post.category}
          </span>
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#0095B3] dark:text-[#00E5FF]">
            {post.language === "ta" ? "தமிழ் · Tamil" : "EN · English"}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text-heading)] sm:text-4xl lg:text-[2.6rem]">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--text-body)] sm:text-lg">
          {post.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-[#00E5FF]" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#A78BFA]" />
            {formatDate(post.date, post.language)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#10B981]" />
            {post.readingTimeMinutes}{" "}
            {post.language === "ta" ? "நிமிட வாசிப்பு" : "min read"}
          </span>
        </div>
      </header>

      {/* Rendered Markdown/MDX Body */}
      <div className="glass-panel mt-8 rounded-2xl p-6 sm:p-10">
        <div className="article-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 px-3 py-1 font-mono text-xs text-[var(--text-body)]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Social Share Bar */}
      <div className="mt-8">
        <ArticleShareBar title={post.title} url={articleUrl} />
      </div>
    </article>
  );
}
