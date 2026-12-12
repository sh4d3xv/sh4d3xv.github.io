import React from 'react';
import { siteConfig } from '../data/config';
import { ArrowRight, MapPin, Mail, Send, Github } from 'lucide-react';

export const Hero: React.FC = () => {
  const { profile, socials } = siteConfig;

  const getSocialIcon = (iconName: string) => {
  switch (iconName) {
  case 'Github': return <Github className="w-5 h-5" />;
  case 'Send': return <Send className="w-5 h-5" />;
  case 'Mail': return <Mail className="w-5 h-5" />;
  default: return <ArrowRight className="w-5 h-5" />;
  }
  };

  return (
  <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
  {/* Background Grid */}
  <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
  <div className="absolute left-6 top-28 hidden h-20 w-px bg-gradient-to-b from-transparent via-zinc-700 to-transparent lg:block" />
  <div className="absolute right-6 bottom-28 hidden h-20 w-px bg-gradient-to-b from-transparent via-zinc-700 to-transparent lg:block" />
  
  <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
  <div className="flex flex-col lg:flex-row items-center gap-12">
  {/* Left Content */}
  <div className="flex-1 space-y-6 animate-fade-in">
  {/* Status Badge */}
  <div className="inline-flex items-center gap-2 rounded-md border border-white/[0.07] bg-zinc-950/40 px-3 py-2 font-mono">
  <span className={`w-2 h-2 rounded-full ${profile.status.online ? 'bg-emerald-400 animate-pulse-subtle' : 'bg-red-400'}`} />
  <span className="text-xs text-zinc-400">{profile.status.text}</span>
  </div>

  {/* Name & Title */}
  <div className="space-y-4">
  <h1 className="text-5xl md:text-7xl font-semibold tracking-[-0.055em]">
  <span className="bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
  {profile.displayName}
  </span>
  </h1>
  <p className="text-lg md:text-xl text-zinc-400">
  {profile.role}
  </p>
  </div>

  {/* Tagline */}
  <p className="text-lg text-zinc-500 max-w-2xl leading-relaxed">
  {profile.tagline}
  </p>

  {/* Location */}
  <div className="flex items-center gap-2 text-zinc-500">
  <MapPin className="w-4 h-4" />
  <span>{profile.location}</span>
  </div>

  {/* CTA Buttons */}
  <div className="flex flex-wrap gap-4 pt-4">
  <a
  href="#projects"
  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-100 text-charcoal-950 font-medium hover:bg-zinc-200 transition-all duration-200 hover:translate-y-[-2px]"
  >
  View Projects
  <ArrowRight className="w-4 h-4" />
  </a>
  <a
  href="#contact"
  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg glass-panel text-zinc-200 font-medium hover:bg-charcoal-800/50 transition-all duration-200 hover:translate-y-[-2px]"
  >
  Contact
  </a>
  </div>

  {/* Social Links */}
  <div className="flex items-center gap-4 pt-4">
  {socials.map((social) => (
  <a
  key={social.platform}
  href={social.url}
  target="_blank"
  rel="noopener noreferrer"
  className="p-2 rounded-lg glass-panel text-zinc-400 hover:text-zinc-100 hover:bg-charcoal-800/50 transition-all duration-200"
  aria-label={social.platform}
  >
  {getSocialIcon(social.icon)}
  </a>
  ))}
  </div>
  </div>

  {/* Right Visual */}
  <div className="flex-1 flex justify-center animate-slide-up">
  <div className="relative w-full max-w-sm" aria-label={`${profile.handle} digital identity`}>
  <div className="absolute -inset-3 rounded-2xl border border-white/[0.04]" />
  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-charcoal-900/80 shadow-2xl">
  <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
  <div className="flex gap-1.5" aria-hidden="true">
  <span className="h-2 w-2 rounded-full bg-zinc-700" />
  <span className="h-2 w-2 rounded-full bg-zinc-800" />
  <span className="h-2 w-2 rounded-full bg-zinc-600" />
  </div>
  <span className="font-mono text-xs text-zinc-600">identity://{profile.handle}</span>
  </div>
  <div className="p-6">
  <p className="font-mono text-xs text-zinc-500">profile.load()</p>
  <div className="mt-5 space-y-4">
  <div className="flex items-center justify-between border-b border-white/[0.05] pb-3">
  <span className="text-sm text-zinc-500">handle</span>
  <span className="font-mono text-sm text-zinc-200">{profile.handle}</span>
  </div>
  <div className="flex items-center justify-between border-b border-white/[0.05] pb-3">
  <span className="text-sm text-zinc-500">focus</span>
  <span className="text-right text-sm text-zinc-300">Systems / Web</span>
  </div>
  <div className="flex items-center justify-between">
  <span className="text-sm text-zinc-500">location</span>
  <span className="text-sm text-zinc-300">{profile.location}</span>
  </div>
  </div>
  <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
  <div className="h-full w-3/4 rounded-full bg-zinc-500" />
  </div>
  </div>
  </div>
  </div>
  </div>
  </div>
  </div>
  </section>
  );
};
