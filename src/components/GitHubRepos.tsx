import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/config';
import { Github, Star, GitFork, Search, AlertCircle } from 'lucide-react';
import type { GitHubRepo } from '../types';

export const GitHubRepos: React.FC = () => {
  const { github } = siteConfig;
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const fetchRepos = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          `https://api.github.com/users/${github.username}/repos?sort=updated&per_page=100`,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal
          }
        );
        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}`);
        }
        const data: unknown = await response.json();
        setRepos(Array.isArray(data) ? data as GitHubRepo[] : []);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Failed to fetch repositories');
        setRepos([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchRepos();
    return () => controller.abort();
  }, [github.username]);

  const filtered = repos.filter(repo =>
    repo.name?.toLowerCase().includes(search.toLowerCase()) ||
    repo.description?.toLowerCase().includes(search.toLowerCase()) ||
    repo.language?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="github" className="py-24 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="space-y-16">
          {/* Header */}
          <div className="space-y-4 animate-fade-in">
            <p className="text-sm font-mono text-zinc-500">Open source</p>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-100">GitHub Repositories</h2>
            <p className="text-lg text-zinc-400 max-w-3xl">
              Explore my public repositories fetched live from GitHub API.
            </p>
          </div>


          {/* Search Bar */}
          <div className="relative animate-slide-up">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              placeholder="Search repositories by name, description, or language..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg glass-panel text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-600 transition-all"
            />
          </div>

          {/* Content */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass-panel rounded-xl p-6 animate-pulse">
                  <div className="h-4 bg-zinc-800 rounded w-3/4 mb-4" />
                  <div className="h-3 bg-zinc-800 rounded w-full mb-2" />
                  <div className="h-3 bg-zinc-800 rounded w-2/3 mb-4" />
                  <div className="flex gap-2">
                    <div className="h-5 bg-zinc-800 rounded w-16" />
                    <div className="h-5 bg-zinc-800 rounded w-16" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-16 animate-slide-up">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-400" />
              <p className="text-zinc-400 mb-2">Repositories could not be loaded.</p>
              <p className="text-sm text-zinc-600">{error}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 animate-slide-up">
              <Search className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
              <p className="text-zinc-400">No repositories match your search.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((repo, index) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-xl p-6 flex flex-col space-y-4 animate-slide-up group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Github className="w-5 h-5 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
                      <h3 className="font-semibold text-zinc-100 group-hover:text-zinc-50 transition-colors truncate">
                        {repo.name}
                      </h3>
                    </div>
                    {repo.fork && (
                      <span className="text-xs px-2 py-0.5 rounded bg-zinc-800/50 text-zinc-500">
                        Fork
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                    {repo.description || 'No description provided.'}
                  </p>

                  {/* Topics */}
                  {repo.topics && repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {repo.topics.slice(0, 3).map(topic => (
                        <span key={topic} className="text-xs px-2 py-0.5 rounded bg-zinc-800/50 text-zinc-500">
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                    {repo.language && (
                      <span className="text-xs text-zinc-500 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-400" />
                        {repo.language}
                      </span>
                    )}
                    <span className="text-xs text-zinc-500 flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="text-xs text-zinc-500 flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
