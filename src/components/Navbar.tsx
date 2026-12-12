import React, { useState } from 'react';
import { Menu, X, Github } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' }
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  React.useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 20);
  window.addEventListener('scroll', handleScroll);
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    },
    { rootMargin: '-35% 0px -55%', threshold: [0.05, 0.25, 0.5] }
  );
  document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
  return () => {
    window.removeEventListener('scroll', handleScroll);
    observer.disconnect();
  };
  }, []);

  return (
  <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
  scrolled ? 'glass-panel border-b border-white/5' : 'bg-transparent'
  }`}>
  <div className="max-w-6xl mx-auto px-5 md:px-6 py-4 flex items-center justify-between">
  {/* Logo */}
  <a href="#home" className="group flex items-center gap-2 text-lg font-bold font-mono text-zinc-100">
  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-zinc-900 text-xs text-zinc-300 transition-colors group-hover:border-zinc-600">s</span>
  sh4d3x
  </a>

  {/* Desktop Nav */}
  <div className="hidden md:flex items-center gap-6">
  {navLinks.map(link => (
  <a
  key={link.href}
  href={link.href}
  className={`relative py-2 text-sm transition-colors ${
    activeSection === link.href.slice(1) ? 'text-zinc-100' : 'text-zinc-500 hover:text-zinc-200'
  }`}
  >
  {link.label}
  {activeSection === link.href.slice(1) && (
    <span className="absolute inset-x-0 -bottom-1 mx-auto h-px w-4 bg-zinc-300" />
  )}
  </a>
  ))}
  <a
  href="https://github.com/sh4d3xv"
  target="_blank"
  rel="noopener noreferrer"
  className="p-2 rounded-lg glass-panel text-zinc-400 hover:text-zinc-100 transition-colors"
  aria-label="GitHub"
  >
  <Github className="w-4 h-4" />
  </a>
  </div>

  {/* Mobile Menu Button */}
  <button
  className="md:hidden p-2 rounded-lg glass-panel text-zinc-400 hover:text-zinc-100 transition-colors"
  onClick={() => setIsOpen(!isOpen)}
  aria-label="Toggle menu"
  aria-expanded={isOpen}
  aria-controls="mobile-navigation"
  >
  {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
  </button>
  </div>

  {/* Mobile Menu */}
  {isOpen && (
  <div id="mobile-navigation" className="md:hidden glass-panel border-t border-white/5">
  <div className="px-6 py-4 space-y-3">
  {navLinks.map(link => (
  <a
  key={link.href}
  href={link.href}
  onClick={() => setIsOpen(false)}
  className="block text-zinc-400 hover:text-zinc-100 transition-colors py-2"
  >
  {link.label}
  </a>
  ))}
  </div>
  </div>
  )}
  </nav>
  );
};
