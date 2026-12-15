export type Locale = "en" | "ta";

export interface LocalizedText {
  en: string;
  ta: string;
}

export type ProjectCategory =
  | "All Projects"
  | "Android Applications"
  | "Web Applications"
  | "AI & Software Tools"
  | "Academic Projects"
  | "Data & Analytics";

export interface ProjectCaseStudy {
  overview: LocalizedText;
  problem: LocalizedText;
  objectives: LocalizedText[];
  features: LocalizedText[];
  techStack: { layer: string; items: string[] }[];
  developmentProcess: { phase: LocalizedText; summary: LocalizedText }[];
  challenges: LocalizedText[];
  solutions: LocalizedText[];
}

export interface GitHubMeta {
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  htmlUrl: string;
  description: string | null;
  topics?: string[];
}

export interface ProjectDeliverable {
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
  pdfUrl?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: LocalizedText;
  description: LocalizedText;
  category: Exclude<ProjectCategory, "All Projects">;
  technologies: string[];
  screenshot: string;
  platformBadges?: string[];
  proofHighlight?: LocalizedText;
  deliverables?: ProjectDeliverable[];
  githubUrl?: string;
  liveUrl?: string;
  repoName?: string;
  featured?: boolean;
  isZSeries?: boolean;
  isCollaborative?: boolean;
  origin: "manual" | "github";
  caseStudy?: ProjectCaseStudy;
  githubMeta?: GitHubMeta;
}

export type ProjectCardSummary = Omit<Project, "caseStudy" | "deliverables">;

export interface SkillItem {
  name: string;
  iconKey: string;
  tag?: LocalizedText;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  accent: "cyan" | "violet" | "emerald";
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  type: LocalizedText;
  highlights: LocalizedText[];
  accent: "cyan" | "violet" | "emerald";
}

export interface EducationItem {
  id: string;
  title: LocalizedText;
  institution: LocalizedText;
  awardingBody?: LocalizedText;
  period: LocalizedText;
  statusBadge: LocalizedText;
  statusType: "completed-awaited" | "upcoming" | "completed";
  details: LocalizedText[];
  highlights?: LocalizedText[];
}

export interface LeadershipItem {
  id: string;
  role: LocalizedText;
  institution: LocalizedText;
  description: LocalizedText;
}

export interface AchievementItem {
  id: string;
  title: LocalizedText;
  issuer: LocalizedText;
  date: string;
  category: LocalizedText;
  accent: "cyan" | "violet" | "emerald";
}

export interface RoadmapStage {
  stage: number;
  code: string;
  title: LocalizedText;
  status: "current" | "active" | "upcoming" | "vision";
  statusLabel: LocalizedText;
  description: LocalizedText;
  accent: "cyan" | "violet" | "emerald";
}

export interface LegacyMilestone {
  id: string;
  label: LocalizedText;
  sublabel: LocalizedText;
  status: "active" | "planned" | "aspiration";
}

export type BlogCategory =
  | "Software Engineering"
  | "AI"
  | "Data Science"
  | "Android Development"
  | "Web Development"
  | "Cybersecurity"
  | "Technology Tutorials"
  | "Programming"
  | "Education"
  | "Entrepreneurship";

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: BlogCategory;
  tags: string[];
  language: Locale;
  featured?: boolean;
  readingTimeMinutes: number;
  author: string;
  coverImage?: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

export interface TeachingBookingOption {
  id: string;
  label: LocalizedText;
  level: LocalizedText;
}

export interface FreelanceServiceOption {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
}
