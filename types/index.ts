export type ProjectCategory = 'app' | 'tool' | 'workspace';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  description: string;
  longDescription?: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  githubAliases?: string[];
  githubStats?: { stars: number; forks: number };
  status: 'active' | 'completed' | 'in-development' | 'public';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  username: string;
  icon: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  homepage?: string | null;
  size: number;
  created_at: string;
  updated_at: string;
  archived: boolean;
  fork: boolean;
}
