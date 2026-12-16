import { Project } from '../types';

// Edit descriptions and add liveUrl / coverImage when you have verified project details.
export const projectsData: Project[] = [
  {
    id: 'zenora',
    title: 'ZENORA',
    category: 'app',
    featured: true,
    status: 'active',
    description: 'A local-first Android music player that brings Spotify and YouTube Music into one quiet library.',
    longDescription: 'ZENORA is a local-first Android music player. See the repository for current project details.',
    technologies: ['Android', 'Kotlin', 'Spotify', 'YouTube Music'],
    highlights: [],
    githubUrl: 'https://github.com/sh4d3xv/zenora',
    liveUrl: 'https://sh4d3xv.github.io/zenora/',
  },
  {
    id: 'spotify-auto-resume',
    title: 'Spotify Auto Resume',
    category: 'tool',
    featured: true,
    status: 'active',
    description: 'A small Kotlin service that remembers playback and picks up where you left off.',
    technologies: ['Kotlin', 'Android', 'Spotify API'],
    highlights: [],
    githubUrl: 'https://github.com/sh4d3xv/Spotify-Auto-Resume',
  },
  {
    id: 'command-center',
    title: 'Command Center',
    githubAliases: ['sh4d3x-command-center'],
    category: 'workspace',
    featured: false,
    status: 'in-development',
    description: 'A local workspace for projects, notes, snippets, system stats, and GitHub activity.',
    technologies: ['React', 'TypeScript', 'Express', 'Vite'],
    highlights: [],
  },
];
