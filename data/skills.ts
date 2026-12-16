import { SkillCategory } from '../types';

// Keep these entries aligned with the technologies you want to present publicly.
export const skillsData: SkillCategory[] = [
  {
    title: 'Interface',
    description: 'The visible layer: layout, interaction, and the details that make it feel right.',
    skills: ['React', 'TypeScript', 'HTML / CSS', 'Tailwind CSS', 'Vite', 'Design systems'],
  },
  {
    title: 'Systems',
    description: 'The pieces behind the screen: APIs, local data, and Android utilities.',
    skills: ['Node.js', 'REST APIs', 'Express', 'Kotlin', 'Android'],
  },
  {
    title: 'Practice',
    description: 'How the work gets made, checked, and shipped.',
    skills: ['Git', 'GitHub', 'Accessibility', 'AI-assisted workflows'],
  },
];
