import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog";
import { getSiteUrl } from "@/lib/utils";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { BilingualSubpageHeader } from "@/components/ui/BilingualSubpageHeader";

export const metadata: Metadata = {
  title: "Blog & Engineering Articles",
  description:
    "Bilingual English and Tamil articles on Software Engineering, AI, Data Science, Android Development, Web Development, Cybersecurity, Education, and Entrepreneurship.",
  alternates: {
    canonical: `${getSiteUrl()}/blog`,
  },
  openGraph: {
    title: "Blog & Engineering Articles | Thangavel Thaparithan",
    description:
      "Bilingual English and Tamil articles on Software Engineering, AI, Data Science, Android, Cybersecurity, and Education.",
    url: `${getSiteUrl()}/blog`,
    images: [{ url: `${getSiteUrl()}/opengraph-image`, width: 1200, height: 630 }],
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <BilingualSubpageHeader
        backHref="/"
        backLabel={{ en: "Back to Portfolio", ta: "முகப்புக்குத் திரும்புக" }}
        eyebrow={{
          en: "MDX PUBLISHING PLATFORM · EN & தமிழ்",
          ta: "MDX கட்டுரை தளம் · ஆங்கிலம் & தமிழ்",
        }}
        title={{
          en: "Technical Blog & Articles",
          ta: "தொழில்நுட்ப வலைப்பதிவு & கட்டுரைகள்",
        }}
        description={{
          en: "Engineering notes, tutorials, and perspectives in English and Tamil across Software Engineering, AI, Data Science, Android, Web Development, Cybersecurity, Education, and Entrepreneurship.",
          ta: "மென்பொருள் பொறியியல், AI, தரவு அறிவியல், Android, வலை உருவாக்கம், இணையப் பாதுகாப்பு, கல்வி மற்றும் தொழில்முனைவு பற்றிய ஆங்கிலம் மற்றும் தமிழ் கட்டுரைகள்.",
        }}
        accent="violet"
        icon="book"
      />
      <BlogListClient posts={posts} />
    </div>
  );
}
