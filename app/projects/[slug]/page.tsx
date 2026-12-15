import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MANUAL_PROJECTS } from "@/data/projects";
import { getMergedProjects } from "@/lib/github";
import { getSiteUrl } from "@/lib/utils";
import { ProjectCaseStudyView } from "@/components/projects/ProjectCaseStudyView";

export async function generateStaticParams() {
  return MANUAL_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await getMergedProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const siteUrl = getSiteUrl();

  return {
    title: `${project.title} — Case Study`,
    description: project.description.en,
    alternates: {
      canonical: `${siteUrl}/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${project.tagline.en}`,
      description: project.description.en,
      url: `${siteUrl}/projects/${project.slug}`,
      images: [{ url: `${siteUrl}${project.screenshot}`, width: 1200, height: 750 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${project.tagline.en}`,
      description: project.description.en,
      images: [`${siteUrl}${project.screenshot}`],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects } = await getMergedProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudyView project={project} />;
}
