import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { BLOG_CATEGORY_LABELS } from "@/data/i18n";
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
      className="mx-auto max-w-3xl px-4 pt-28 pb-24 sm:px-6 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-heading)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>
          {post.language === "ta"
            ? "அனைத்துக் கட்டுரைகளுக்கும் திரும்புக"
            : "Back to Articles"}
        </span>
      </Link>

      <header className="mt-6 border-b border-[var(--border-subtle)] pb-7">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
          <span className="text-[var(--accent-primary)]">
            {BLOG_CATEGORY_LABELS[post.language][post.category]}
          </span>
          <span aria-hidden="true">·</span>
          <span>{post.language === "ta" ? "தமிழ்" : "English"}</span>
        </div>

        <h1 className="mt-3 font-sans text-3xl font-semibold leading-tight tracking-[-0.03em] text-[var(--text-heading)] sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-3.5 text-base leading-relaxed text-[var(--text-body)]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(post.date, post.language)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTimeMinutes}{" "}
            {post.language === "ta" ? "நிமிட வாசிப்பு" : "min read"}
          </span>
        </div>
      </header>

      <div className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9">
        <div className="article-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>

        <div className="mt-10 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <ArticleShareBar title={post.title} url={articleUrl} />
      </div>
    </article>
  );
}
