import React from 'react';
import { siteConfig } from '../data/config';
import { Code2, Cpu, Globe } from 'lucide-react';

const iconMap = {
  Code2: <Code2 className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />
};

export const About: React.FC = () => {
  const { profile } = siteConfig;
  const interests = [
  { icon: 'Cpu', title: 'Systems & Kernel', desc: 'Low-level architecture, ARM64 tuning, and Linux kernel optimization.' },
  { icon: 'Code2', title: 'Software Engineering', desc: 'Clean, modular, and high-performance application development.' },
  { icon: 'Globe', title: 'Web Development', desc: 'Modern, responsive, and accessible user interfaces.' }
  ];

  return (
  <section id="about" className="py-24 relative">
  <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
  <div className="max-w-6xl mx-auto px-6 relative z-10">
  <div className="space-y-16">
  {/* Section Header */}
  <div className="space-y-4 animate-fade-in">
  <p className="text-sm font-mono text-zinc-500">About</p>
  <h2 className="text-4xl md:text-5xl font-bold text-zinc-100">Who I Am</h2>
  <p className="text-lg text-zinc-400 max-w-3xl leading-relaxed">{profile.bio}</p>
  </div>

  {/* Story */}
  <div className="glass-panel rounded-2xl p-8 md:p-10 space-y-6 animate-slide-up">
  <h3 className="text-2xl font-semibold text-zinc-200">My Story</h3>
  <div className="space-y-4">
  {profile.aboutStory.map((story, index) => (
  <p key={index} className="text-zinc-400 leading-relaxed">{story}</p>
  ))}
  </div>
  </div>

  {/* Interests Grid */}
  <div className="grid md:grid-cols-3 gap-6">
  {interests.map((item, index) => (
  <div
  key={index}
  className="glass-card rounded-xl p-6 space-y-4 animate-slide-up"
  style={{ animationDelay: `${index * 100}ms` }}
  >
  <div className="text-zinc-300">{iconMap[item.icon as keyof typeof iconMap]}</div>
  <h4 className="text-lg font-semibold text-zinc-200">{item.title}</h4>
  <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
  </div>
  ))}
  </div>
  </div>
  </div>
  </section>
  );
};
