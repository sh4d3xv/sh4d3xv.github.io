import React from 'react';
import { siteConfig } from '../data/config';
import { Terminal, Cpu, Code2, Wrench } from 'lucide-react';

const levelColor: Record<string, string> = {
  Advanced: 'text-emerald-400',
  Proficient: 'text-blue-400',
  Intermediate: 'text-amber-400'
};

const iconMap: Record<string, React.ReactNode> = {
  'Programming Languages': <Code2 className="w-5 h-5" />,
  'Systems & Kernel': <Cpu className="w-5 h-5" />,
  'Web & Frameworks': <Terminal className="w-5 h-5" />,
  'Tools & Infrastructure': <Wrench className="w-5 h-5" />
};

export const Skills: React.FC = () => {
  const { skills } = siteConfig;

  return (
  <section id="skills" className="py-24 relative">
  <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
  <div className="max-w-6xl mx-auto px-6 relative z-10">
  <div className="space-y-16">
  {/* Header */}
  <div className="space-y-4 animate-fade-in">
  <p className="text-sm font-mono text-zinc-500">Expertise</p>
  <h2 className="text-4xl md:text-5xl font-bold text-zinc-100">Skills & Tools</h2>
  </div>

  {/* Skills Grid */}
  <div className="grid md:grid-cols-2 gap-6">
  {skills.map((category, index) => (
  <div
  key={category.title}
  className="glass-card rounded-xl p-6 md:p-8 space-y-6 animate-slide-up"
  style={{ animationDelay: `${index * 100}ms` }}
  >
  {/* Category Header */}
  <div className="flex items-center gap-3">
  <div className="p-2 rounded-lg bg-zinc-800/50 text-zinc-300">
  {iconMap[category.title]}
  </div>
  <div>
  <h3 className="text-xl font-semibold text-zinc-100">{category.title}</h3>
  <p className="text-sm text-zinc-500">{category.description}</p>
  </div>
  </div>

  {/* Skills List */}
  <div className="space-y-3">
  {category.skills.map(skill => (
  <div key={skill.name} className="flex items-center justify-between group">
  <span className="text-sm text-zinc-300 group-hover:text-zinc-100 transition-colors">
  {skill.name}
  </span>
  <span className={`text-xs font-medium ${levelColor[skill.level]}`}>
  {skill.level}
  </span>
  </div>
  ))}
  </div>
  </div>
  ))}
  </div>
  </div>
  </div>
  </section>
  );
};
