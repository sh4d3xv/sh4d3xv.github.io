import { SocialLink } from '../types';
import { socialLinks } from './social';

// Additional verified social profiles can be added here when available.
export const socialsData: SocialLink[] = [
  { platform: 'GitHub', url: socialLinks.github, username: 'sh4d3xv', icon: 'Github' },
  { platform: 'Email', url: `mailto:${socialLinks.email}`, username: socialLinks.email, icon: 'Mail' },
  { platform: 'Telegram', url: socialLinks.telegramUrl, username: socialLinks.telegram, icon: 'Send' },
];
