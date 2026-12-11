import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { calculateReadingTime } from "@/lib/utils";
import type { BlogCategory, BlogPost, BlogPostMeta, Locale } from "@/types/portfolio";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export const BLOG_CATEGORIES: BlogCategory[] = [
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

function parsePostFile(filename: string): BlogPost | null {
  try {
    const filePath = path.join(BLOG_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const slug = filename.replace(/\.(mdx|md)$/i, "");

    const title = typeof data.title === "string" ? data.title : slug;
    const excerpt = typeof data.excerpt === "string" ? data.excerpt : "";
    const date = typeof data.date === "string" ? data.date : "2026-01-01";
    const category = (data.category as BlogCategory) || "Software Engineering";
    const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
    const language: Locale = data.language === "ta" ? "ta" : "en";
    const featured = Boolean(data.featured);
    const author = typeof data.author === "string" ? data.author : "Thangavel Thaparithan";
    const coverImage = typeof data.coverImage === "string" ? data.coverImage : undefined;

    return {
      slug,
      title,
      excerpt,
      date,
      category,
      tags,
      language,
      featured,
      readingTimeMinutes: calculateReadingTime(content),
      author,
      coverImage,
      content,
    };
  } catch {
    return null;
  }
}

export function getAllBlogPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => /\.(mdx|md)$/i.test(f));

  const posts = files
    .map(parsePostFile)
    .filter((p): p is BlogPost => p !== null)
    .map(({ content: _content, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return posts;
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  if (!fs.existsSync(BLOG_DIR)) return null;
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  for (const ext of [".mdx", ".md"]) {
    const candidate = `${safeSlug}${ext}`;
    const fullPath = path.join(BLOG_DIR, candidate);
    if (fs.existsSync(fullPath)) {
      return parsePostFile(candidate);
    }
  }
  return null;
}

export function getAllBlogSlugs(): string[] {
  return getAllBlogPosts().map((p) => p.slug);
}
