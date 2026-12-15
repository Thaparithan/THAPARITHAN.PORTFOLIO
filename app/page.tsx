import type { Metadata } from "next";
import { getMergedProjects } from "@/lib/github";
import { getAllBlogPosts } from "@/lib/blog";
import { getSiteUrl } from "@/lib/utils";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TeachingSection } from "@/components/sections/TeachingSection";
import { FreelancingSection } from "@/components/sections/FreelancingSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { JourneyVisionSection } from "@/components/sections/JourneyVisionSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { CvSection } from "@/components/sections/CvSection";
import { ContactSection } from "@/components/sections/ContactSection";
import type { ProjectCardSummary } from "@/types/portfolio";

export const metadata: Metadata = {
  alternates: {
    canonical: getSiteUrl(),
  },
};

export const revalidate = 1800;

export default async function HomePage() {
  const [{ projects, liveSynced, syncedAt }, blogPosts] = await Promise.all([
    getMergedProjects(),
    Promise.resolve(getAllBlogPosts()),
  ]);

  // Strip heavy bilingual caseStudy essays & deliverable galleries before passing to Client Component
  // Cuts initial homepage RSC HTML payload by ~60% while keeping full case studies on /projects/[slug]
  const projectSummaries: ProjectCardSummary[] = projects.map(
    ({ caseStudy: _cs, deliverables: _deliv, ...summary }) => {
      void _cs;
      void _deliv;
      return summary;
    }
  );

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection
        projects={projectSummaries}
        liveSynced={liveSynced}
        syncedAt={syncedAt}
      />
      <SkillsSection />
      <ExperienceSection />
      <TeachingSection />
      <FreelancingSection />
      <EducationSection />
      <JourneyVisionSection />
      <BlogPreviewSection posts={blogPosts} />
      <CvSection />
      <ContactSection />
    </>
  );
}
