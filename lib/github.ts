import { MANUAL_PROJECTS } from "@/data/projects";
import type { GitHubMeta, Project, ProjectCategory } from "@/types/portfolio";

interface GitHubApiRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
  topics?: string[];
  homepage?: string | null;
}

export interface GitHubSyncResult {
  projects: Project[];
  liveSynced: boolean;
  syncedAt: string | null;
  repoCount: number;
}

const CACHE_TTL_MS = 30 * 60 * 1000;
let memoryCache: { expiresAt: number; repos: GitHubApiRepo[]; syncedAt: string } | null = null;

function inferCategory(repo: GitHubApiRepo): Exclude<ProjectCategory, "All Projects"> {
  const lang = (repo.language || "").toLowerCase();
  const hay = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();

  if (lang === "kotlin" || hay.includes("android") || hay.includes("camerax") || hay.includes("compose")) {
    return "Android Applications";
  }
  if (hay.includes("data") || hay.includes("analytics") || lang === "jupyter notebook") {
    return "Data & Analytics";
  }
  if (lang === "python" || hay.includes("ai") || hay.includes("gemini") || hay.includes("tool") || hay.includes("cli")) {
    return "AI & Software Tools";
  }
  return "Web Applications";
}

function slugifyRepo(name: string): string {
  return `gh-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export async function fetchGitHubRepos(): Promise<{
  repos: GitHubApiRepo[];
  liveSynced: boolean;
  syncedAt: string | null;
}> {
  if (memoryCache && Date.now() < memoryCache.expiresAt) {
    return {
      repos: memoryCache.repos,
      liveSynced: true,
      syncedAt: memoryCache.syncedAt,
    };
  }

  const username = process.env.GITHUB_USERNAME || "Thaparithan";
  const token = process.env.GITHUB_TOKEN;

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "thaparithan-portfolio/1.0",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
      {
        headers,
        signal: controller.signal,
        next: { revalidate: 1800 },
      }
    );

    clearTimeout(timeout);

    if (!res.ok) {
      return { repos: [], liveSynced: false, syncedAt: null };
    }

    const data = (await res.json()) as unknown;
    if (!Array.isArray(data)) {
      return { repos: [], liveSynced: false, syncedAt: null };
    }

    const publicRepos = (data as GitHubApiRepo[]).filter(
      (repo) => !repo.private && !repo.archived
    );
    const syncedAt = new Date().toISOString();

    memoryCache = {
      expiresAt: Date.now() + CACHE_TTL_MS,
      repos: publicRepos,
      syncedAt,
    };

    return { repos: publicRepos, liveSynced: true, syncedAt };
  } catch {
    return { repos: [], liveSynced: false, syncedAt: null };
  }
}

export async function getMergedProjects(): Promise<GitHubSyncResult> {
  const { repos, liveSynced, syncedAt } = await fetchGitHubRepos();

  if (!liveSynced || repos.length === 0) {
    return {
      projects: MANUAL_PROJECTS,
      liveSynced: false,
      syncedAt: null,
      repoCount: 0,
    };
  }

  const repoByLowerName = new Map<string, GitHubApiRepo>();
  for (const repo of repos) {
    repoByLowerName.set(repo.name.toLowerCase(), repo);
  }

  const matchedNames = new Set<string>();

  // 1. Enrich manual projects with genuine live GitHub stats while strictly prioritizing manual descriptions & metadata
  const enrichedManual: Project[] = MANUAL_PROJECTS.map((project) => {
    const key = project.repoName?.toLowerCase();
    if (!key) return project;

    const repo = repoByLowerName.get(key);
    if (!repo) return project;

    matchedNames.add(key);

    const githubMeta: GitHubMeta = {
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      updatedAt: repo.updated_at,
      htmlUrl: repo.html_url,
      description: repo.description,
      topics: repo.topics || [],
    };

    return {
      ...project,
      githubMeta,
    };
  });

  // 2. Append any additional verified public repositories not already manually curated
  // Explicitly filter self-referential portfolio repo & alias repos already covered by curated flagship case studies
  const usernameLower = (process.env.GITHUB_USERNAME || "Thaparithan").toLowerCase();
  const ignoredRepos = new Set([
    usernameLower,
    "thaparithan.portfolio",
    "zscan-android",
    "zview-feedback-web",
  ]);
  const autoProjects: Project[] = repos
    .filter(
      (repo) =>
        !matchedNames.has(repo.name.toLowerCase()) &&
        !ignoredRepos.has(repo.name.toLowerCase()) &&
        !repo.fork
    )
    .slice(0, 12)
    .map((repo) => {
      const descEn =
        repo.description?.trim() ||
        `Public GitHub repository developed under ZYNOR CREATION (${repo.language || "Software Project"}).`;
      const descTa =
        repo.description?.trim() ||
        `ZYNOR CREATION கீழ் GitHub-இல் வெளியிடப்பட்ட பொது மென்பொருள் களஞ்சியம் (${repo.language || "மென்பொருள்"}).`;

      const techs = [
        ...(repo.language ? [repo.language] : []),
        ...(repo.topics || []).slice(0, 4),
      ];

      return {
        slug: slugifyRepo(repo.name),
        title: repo.name,
        tagline: {
          en: repo.language ? `${repo.language} · GitHub Repository` : "Public GitHub Repository",
          ta: repo.language ? `${repo.language} · GitHub களஞ்சியம்` : "பொது GitHub களஞ்சியம்",
        },
        description: {
          en: descEn,
          ta: descTa,
        },
        category: inferCategory(repo),
        technologies: techs.length > 0 ? techs : ["GitHub"],
        screenshot: "/projects/real-github-default.jpg",
        githubUrl: repo.html_url,
        repoName: repo.name,
        origin: "github",
        githubMeta: {
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          language: repo.language,
          updatedAt: repo.updated_at,
          htmlUrl: repo.html_url,
          description: repo.description,
          topics: repo.topics || [],
        },
      };
    });

  return {
    projects: [...enrichedManual, ...autoProjects],
    liveSynced: true,
    syncedAt,
    repoCount: repos.length,
  };
}
