import React, { useState } from 'react';
import { siteConfig } from '../data/config';
import { ExternalLink, Github, Code2 } from 'lucide-react';

type Category = 'all' | 'systems' | 'kernel' | 'web';

const categoryFilter: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Systems', value: 'systems' },
  { label: 'Kernel', value: 'kernel' },
  { label: 'Web', value: 'web' }
];

const statusBadge: Record<string, { label: string; color: string }> = {
  active: { label: 'Active', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  'in-development': { label: 'In development', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  completed: { label: 'Completed', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' }
};

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<Category>('all');
  const { projects } = siteConfig;
  const filtered = filter === 'all' ? projects : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-12">
        <div className="space-y-3 animate-fade-in">
          <p className="text-sm font-mono text-zinc-500">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-zinc-100">Projects</h2>
        </div>

        <div className="flex flex-wrap gap-2 animate-slide-up">
          {categoryFilter.map(tab => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                filter === tab.value
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'border border-white/[0.07] bg-zinc-950/30 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-16 text-zinc-500">
              <Code2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No projects found in this category.</p>
            </div>
          ) : (
            filtered.map((project, index) => (
              <article
                key={project.id}
                className="glass-card group rounded-xl overflow-hidden flex flex-col animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6 pb-4 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md border border-white/[0.06] bg-zinc-900/70">
                        <Code2 className="w-5 h-5 text-zinc-400 transition-colors group-hover:text-zinc-200" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-zinc-100">{project.title}</h3>
                        <span className={`mt-1 inline-flex text-[11px] px-2 py-0.5 rounded-md border ${statusBadge[project.status]?.color || 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30'}`}>
                          {statusBadge[project.status]?.label || project.status}
                        </span>
                      </div>
                    </div>
                    {project.featured && (
                      <span className="shrink-0 text-[10px] font-mono text-zinc-400 border border-white/[0.06] px-2 py-1 rounded-md">Featured</span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
                </div>

                <div className="px-6 pb-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map(tech => (
                    <span key={tech} className="text-xs px-2 py-1 rounded-md border border-white/[0.05] bg-zinc-900/50 text-zinc-400">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="px-6 pb-5 space-y-2">
                  {project.highlights.slice(0, 2).map((highlight, highlightIndex) => (
                    <p key={highlightIndex} className="text-xs text-zinc-500 leading-relaxed">
                      <span className="mr-2 text-zinc-700">—</span>{highlight}
                    </p>
                  ))}
                </div>

                <div className="mt-auto px-6 py-4 border-t border-white/[0.06] flex items-center gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Repository
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live demo
                    </a>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
