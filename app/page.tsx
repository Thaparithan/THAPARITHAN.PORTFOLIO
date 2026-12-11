import { getMergedProjects } from "@/lib/github";
import { getAllBlogPosts } from "@/lib/blog";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TeachingSection } from "@/components/sections/TeachingSection";
import { FreelancingSection } from "@/components/sections/FreelancingSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { JourneyVisionSection } from "@/components/sections/JourneyVisionSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { CvSection } from "@/components/sections/CvSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const revalidate = 1800;

export default async function HomePage() {
  const [{ projects, liveSynced, syncedAt }, blogPosts] = await Promise.all([
    getMergedProjects(),
    Promise.resolve(getAllBlogPosts()),
  ]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection
        projects={projects}
        liveSynced={liveSynced}
        syncedAt={syncedAt}
      />
      <SkillsSection />
      <ExperienceSection />
      <TeachingSection />
      <FreelancingSection />
      <EducationSection />
      <JourneyVisionSection />
      <BookingSection />
      <BlogPreviewSection posts={blogPosts} />
      <CvSection />
      <ContactSection />
    </>
  );
}
