export interface ProfileData {
  handle: string;
  displayName: string;
  role: string;
  tagline: string;
  status: string;
  bio: string;
  aboutStatement: string;
  aboutBody: string;
  interests: string[];
  philosophy: string;
  learning: string[];
  email: string;
  location?: string;
}

// Update this file with personal details before publishing.
export const profileData: ProfileData = {
  handle: 'sh4d3xv',
  displayName: 'SH4D3X',
  role: 'Independent developer focused on web and software.',
  tagline: 'Web interfaces, Android tools, and small systems.',
  status: 'Open to thoughtful collaborations',
  bio: 'I design and build web interfaces, Android tools, and small systems, with a bias for clarity.',
  aboutStatement: 'I build web interfaces and small software, then use each project to understand the whole system a little better.',
  aboutBody: 'My work moves between frontend craft, Android utilities, and the backend pieces that hold them together. I prefer small, legible systems over clever ones, and I keep experimenting with AI and automation where they solve a real problem.',
  interests: ['web interfaces', 'Android tools', 'small systems'],
  philosophy: 'Start with the problem, keep the surface small, and only add what proves useful.',
  learning: ['AI-assisted workflows', 'local-first apps', 'interface detail'],
  email: 'sh4d3x.dev@gmail.com',
};
