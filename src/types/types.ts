export type ProjectCategoryId = string;

export interface ProjectCategory {
  id: ProjectCategoryId;
  label: string;
}

export interface Project {
  id: number;
  category: ProjectCategoryId;
  title: string;
  description: string;
  techStack: string[];
  githubLink: string | null;
  liveDemo: string | null;
  image: string;
  featured?: boolean;
  alarm?: boolean;
  process?: boolean;
}

export interface ProjectsData {
  categories: ProjectCategory[];
  projects: Project[];
}

// GitHub API javobidan faqat ishlatiladigan maydonlar
export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
}

// Ish tajribasi va ta'lim uchun umumiy yozuv
export interface TimelineItem {
  id: number;
  title: string;
  url: string | null;
  subtitle: string;
  period: string;
  location: string | null;
  summary: string;
  highlights: string[];
}
