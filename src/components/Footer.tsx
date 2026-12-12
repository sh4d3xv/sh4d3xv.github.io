import React from 'react';
import { Github } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
  <footer className="py-12 border-t border-white/5">
  <div className="max-w-6xl mx-auto px-6">
  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
  <div className="flex items-center gap-2">
  <span className="text-sm text-zinc-500">
  © {currentYear} sh4d3x. All rights reserved.
  </span>
  </div>

  <div className="flex items-center gap-4">
  <a
  href="https://github.com/sh4d3xv"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
  >
  <Github className="w-4 h-4" />
  GitHub
  </a>
  <span className="text-zinc-700">|</span>
  <span className="text-sm text-zinc-600">
  Built with React, TypeScript & Tailwind CSS
  </span>
  </div>
  </div>
  </div>
  </footer>
  );
};
