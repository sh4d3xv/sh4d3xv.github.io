export interface Project {
  id: string;
  title: string;
  category: 'systems' | 'web' | 'kernel';
  featured: boolean;
  description: string;
  longDescription?: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  status: 'active' | 'completed' | 'in-development';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: 'Advanced' | 'Proficient' | 'Intermediate';
    iconName?: string;
  }[];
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
  updated_at: string;
  archived: boolean;
  fork: boolean;
}

export interface SiteConfig {
  profile: {
    handle: string;
    displayName: string;
    role: string;
    tagline: string;
    location: string;
    status: {
      online: boolean;
      text: string;
    };
    bio: string;
    aboutStory: string[];
    email: string;
  };
  socials: SocialLink[];
  projects: Project[];
  skills: SkillCategory[];
  github: {
    username: string;
  };
}
