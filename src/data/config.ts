import { SiteConfig } from '../types';
import { profileData } from './profile';
import { projectsData } from './projects';
import { skillsData } from './skills';
import { socialsData } from './socials';

export const siteConfig: SiteConfig = {
  profile: profileData,
  socials: socialsData,
  projects: projectsData,
  skills: skillsData,
  github: {
    username: "sh4d3xv"
  }
};
