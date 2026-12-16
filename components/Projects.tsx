import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, Github, GitFork, MoreHorizontal, Play, Search, SkipBack, SkipForward, Star } from 'lucide-react';
import { siteConfig } from '../data/config';
import { socialLinks } from '../data/social';
import { useGitHubRepos } from '../hooks/GitHubReposContext';
import type { GitHubRepo, Project, ProjectCategory } from '../types';
import { SectionHeading } from './SectionHeading';
import { stagger } from '../lib/motion';

const MAX_DISCOVERED_BATCH = 6;

const filters: { label: string; value: 'all' | ProjectCategory }[] = [
  { label: 'All work', value: 'all' },
  { label: 'Apps', value: 'app' },
  { label: 'Tools', value: 'tool' },
  { label: 'Workspace', value: 'workspace' },
];

const statusLabels: Record<string, string> = {
  active: 'Ongoing',
  completed: 'Complete',
  'in-development': 'In development',
  public: 'Public repo',
};

const filterLabels: Record<'all' | ProjectCategory, string> = {
  all: 'all categories',
  app: 'apps',
  tool: 'tools',
  workspace: 'workspace',
};

function normalizeRepoName(name: string) {
  return name.trim().replace(/\.git$/i, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getRepoSlug(url?: string) {
  if (!url) return '';
  try {
    return new URL(url).pathname.split('/').filter(Boolean).at(-1) ?? '';
  } catch {
    return '';
  }
}

function getSafeHomepage(homepage?: string | null) {
  if (!homepage?.trim()) return undefined;
  try {
    const value = homepage.trim();
    const candidate = /^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`;
    const url = new URL(candidate);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function toDiscoveredProject(repo: GitHubRepo): Project {
  const normalizedTopics = new Set(repo.topics.map(normalizeRepoName));
  const language = repo.language?.toLowerCase();
  const appLanguages = ['kotlin', 'html', 'css', 'javascript', 'typescript'];
  const category: ProjectCategory = normalizedTopics.has('workspace') || normalizedTopics.has('dashboard')
    ? 'workspace'
    : appLanguages.includes(language ?? '') || ['android', 'mobile', 'mobileapp', 'app', 'webapp', 'website'].some((topic) => normalizedTopics.has(topic))
      ? 'app'
      : 'tool';
  const technologies = [...new Set([repo.language?.trim(), ...repo.topics.map((topic) => topic.trim())])]
    .filter((technology): technology is string => Boolean(technology))
    .slice(0, 4);

  return {
    id: `github-${repo.id}`,
    title: repo.name,
    category,
    featured: false,
    status: 'public',
    description: repo.description?.trim() || 'Public repository. Visit GitHub for the README and project details.',
    technologies,
    highlights: [],
    githubUrl: repo.html_url,
    liveUrl: getSafeHomepage(repo.homepage),
    githubStats: { stars: repo.stargazers_count, forks: repo.forks_count },
  };
}

function ProjectPreview({ project }: { project: Project }) {
  if (project.id.startsWith('github-')) {
    return (
      <div className="product-preview preview-repository" aria-hidden="true">
        <div className="repository-window">
          <div className="repository-titlebar">
            <span><Github size={13} /> SH4D3X / GitHub</span>
            <span className="repository-visibility">PUBLIC</span>
          </div>
          <div className="repository-content">
            <div className="repository-heading">
              <span className="repository-mark"><Github size={20} /></span>
              <div>
                <p className="repository-eyebrow">OPEN SOURCE REPOSITORY</p>
                <h4>{project.title}</h4>
              </div>
            </div>
            <p className="repository-description">{project.description}</p>
            {project.technologies.length > 0 && (
              <div className="repository-topics">
                {project.technologies.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            )}
            <div className="repository-details">
              <span><i className="repository-language-dot" />{project.technologies[0] || 'Public project'}</span>
              <span><Star size={12} />{project.githubStats?.stars.toLocaleString() ?? 0}</span>
              <span><GitFork size={12} />{project.githubStats?.forks.toLocaleString() ?? 0}</span>
            </div>
            {project.githubUrl && <p className="repository-clone"><span>$</span> git clone {project.githubUrl.replace(/^https:\/\//, '')}</p>}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'zenora') {
    return (
      <div className="product-preview preview-zenora" aria-hidden="true">
        <div className="zenora-window">
          <div className="preview-titlebar">
            <span className="preview-brand"><i>Z</i> zenora</span>
            <span className="preview-window-dots"><i /><i /><i /></span>
          </div>
          <div className="zenora-layout">
            <aside className="zenora-sidebar">
              <span className="preview-side-label">LIBRARY</span>
              <span className="preview-side-item is-selected">For you</span>
              <span className="preview-side-item">Playlists</span>
              <span className="preview-side-item">Albums</span>
              <span className="preview-side-label preview-playlist-label">YOUR PLAYLISTS</span>
              <span className="preview-side-item">After hours</span>
              <span className="preview-side-item">Soft focus</span>
              <span className="preview-offline"><i />Offline library</span>
            </aside>
            <div className="zenora-main">
              <div className="preview-toolbar">
                <span className="preview-search"><Search size={12} /> Search your library</span>
                <span className="preview-avatar">A</span>
              </div>
              <div className="zenora-heading">
                <span className="preview-side-label">YOUR MUSIC, YOUR WAY</span>
                <h4>Good evening.</h4>
              </div>
              <div className="zenora-albums">
                <div className="zenora-album"><span className="album-art album-art-one"><i /></span><b>Night drive</b><small>12 tracks</small></div>
                <div className="zenora-album"><span className="album-art album-art-two"><i /></span><b>Soft focus</b><small>18 tracks</small></div>
                <div className="zenora-album"><span className="album-art album-art-three"><i /></span><b>In rotation</b><small>24 tracks</small></div>
              </div>
              <div className="zenora-player">
                <span className="player-art album-art album-art-two"><i /></span>
                <span className="player-track"><b>Midnight City</b><small>M83</small></span>
                <span className="player-controls"><SkipBack size={12} /><Play size={14} /><SkipForward size={12} /></span>
                <MoreHorizontal size={15} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'spotify-auto-resume') {
    return (
      <div className="product-preview preview-resume" aria-hidden="true">
        <div className="resume-window">
          <div className="resume-titlebar">
            <span className="resume-app-mark">R</span>
            <span>Spotify Auto Resume</span>
            <MoreHorizontal size={17} />
          </div>
          <div className="resume-content">
            <div className="resume-heading">
              <span className="preview-side-label">ANDROID SERVICE / 01</span>
              <h4>Playback monitor</h4>
              <p>Pick up where your listening left off.</p>
            </div>
            <div className="resume-state">
              <span className="resume-state-icon"><Play size={15} fill="currentColor" /></span>
              <span className="resume-state-copy"><small>SERVICE STATUS</small><b>Running smoothly</b></span>
              <span className="resume-switch"><i /></span>
            </div>
            <div className="resume-track">
              <span className="resume-album-art"><i /></span>
              <span className="resume-track-copy"><b>Sunset Lover</b><small>Petit Biscuit · paused 8 min ago</small></span>
              <span className="resume-action">RESUME</span>
            </div>
            <div className="resume-settings">
              <span><i className="resume-check"><Check size={10} /></i>Remember last session</span>
              <span><i className="resume-check"><Check size={10} /></i>Reconnect on Bluetooth</span>
            </div>
            <div className="resume-foot"><span>LAST CHECK&nbsp; 09:41</span><span>ALL SYSTEMS NORMAL</span></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-preview preview-command" aria-hidden="true">
      <div className="command-window">
        <div className="command-titlebar">
          <span className="command-mark">⌘</span><b>command center</b><span className="command-path">/ workspace</span>
          <span className="command-avatar">S</span>
        </div>
        <div className="command-layout">
          <aside className="command-sidebar">
            <span className="preview-side-label">WORKSPACE</span>
            <span className="command-nav-item is-current">Overview</span>
            <span className="command-nav-item">Projects</span>
            <span className="command-nav-item">Notes</span>
            <span className="command-nav-item">Activity</span>
          </aside>
          <div className="command-main">
            <div className="command-heading"><span className="preview-side-label">WEDNESDAY / TODAY</span><h4>Your workspace</h4></div>
            <div className="command-metrics">
              <div><small>ACTIVE PROJECTS</small><b>04</b><span>+2 this month</span></div>
              <div><small>OPEN TASKS</small><b>12</b><span>3 due today</span></div>
              <div><small>FOCUS TIME</small><b>5.4h</b><span>across 4 sessions</span></div>
            </div>
            <div className="command-lower">
              <div className="command-chart"><span className="preview-side-label">WEEKLY ACTIVITY</span><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div><div className="chart-days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div></div>
              <div className="command-tasks"><span className="preview-side-label">UP NEXT</span><p><i />Refine project cards</p><p><i />Review Android build</p><p><i />Update README</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [visibleRepoCount, setVisibleRepoCount] = useState(MAX_DISCOVERED_BATCH);
  const { projects, github } = siteConfig;
  const { repos, status: githubStatus, retry } = useGitHubRepos();

  const allDiscoveredProjects = useMemo(() => {
    const curatedNames = new Set(
      projects.flatMap((project) => [
        project.id,
        project.title,
        github.username,
        ...(project.githubAliases ?? []),
        getRepoSlug(project.githubUrl),
      ]).map(normalizeRepoName).filter(Boolean),
    );

    return repos
      .filter((repo) => !curatedNames.has(normalizeRepoName(repo.name)))
      .map(toDiscoveredProject);
  }, [github.username, projects, repos]);
  const discoveredProjects = useMemo(
    () => allDiscoveredProjects.slice(0, visibleRepoCount),
    [allDiscoveredProjects, visibleRepoCount],
  );
  const allProjects = useMemo(() => [...projects, ...discoveredProjects], [projects, discoveredProjects]);
  const filtered = filter === 'all' ? allProjects : allProjects.filter((project) => project.category === filter);
  const categories = useMemo(() => new Set(allProjects.map((project) => project.category)), [allProjects]);
  const visibleFilters = filters.filter((item) => item.value === 'all' || categories.has(item.value));

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="page-width">
        <SectionHeading
          id="projects-title"
          title="Selected work."
          description="Projects I keep returning to, built end to end."
        />

        <div className="project-toolbar">
          <p className="project-count" aria-live="polite">
            <span className="count-num">{String(filtered.length).padStart(2, '0')}</span>{' '}
            <span>{filtered.length === 1 ? 'project' : 'projects'}</span>{' '}
            <span className="project-count-divider" aria-hidden="true">/</span>{' '}
            <span>{filterLabels[filter]}</span>
          </p>

          <div className="filters" role="group" aria-label="Filter projects by category">
            {visibleFilters.map((item) => (
              <button
                key={item.value}
                className={`filter-button${filter === item.value ? ' is-active' : ''}`}
                type="button"
                onClick={() => setFilter(item.value)}
                aria-pressed={filter === item.value}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="project-list" key={filter}>
          {filtered.map((project, index) => (
            <article
              className={`project-row${project.featured ? ' is-featured' : ''}${index % 2 ? ' is-reversed' : ''}`}
              key={project.id}
              style={stagger(index, 90)}
            >
              <div className="project-cover">
                {project.coverImage ? (
                  <img src={project.coverImage} alt={`${project.title} project preview`} loading="lazy" />
                ) : (
                  <ProjectPreview project={project} />
                )}
              </div>

              <div className="project-body">
                <div className="project-kicker">
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="project-category">{project.category}</span>
                  <span className="project-status">
                    <i className="status-dot" aria-hidden="true" />
                    {statusLabels[project.status] ?? project.status}
                  </span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <ul className="project-tags" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>

                <div className="project-links">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      <Github size={14} aria-hidden="true" />Source code <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      <ExternalLink size={14} aria-hidden="true" />Live demo <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                  {!project.githubUrl && !project.liveUrl && <span className="project-private">Private build</span>}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && <p className="project-empty">No projects in this category yet.</p>}

        <div className="project-footer">
          <p className="project-sync" role="status" aria-live="polite">
            <i className={`status-dot${githubStatus === 'error' ? ' is-error' : ''}`} aria-hidden="true" />
            {githubStatus === 'loading'
              ? 'Checking GitHub for new projects…'
              : githubStatus === 'error'
                ? 'GitHub sync is unavailable. Curated projects are still here.'
                : allDiscoveredProjects.length > 0
                  ? `Found ${allDiscoveredProjects.length} additional public ${allDiscoveredProjects.length === 1 ? 'project' : 'projects'} on GitHub.`
                  : 'GitHub sync complete.'}
          </p>
          <div className="project-footer-actions">
            {githubStatus === 'error' && <button className="project-sync-retry" type="button" onClick={retry}>Try again</button>}
            {githubStatus === 'ready' && discoveredProjects.length < allDiscoveredProjects.length && (
              <button
                className="project-sync-retry"
                type="button"
                onClick={() => setVisibleRepoCount((count) => Math.min(count + MAX_DISCOVERED_BATCH, allDiscoveredProjects.length))}
              >
                Show {Math.min(MAX_DISCOVERED_BATCH, allDiscoveredProjects.length - discoveredProjects.length)} more
              </button>
            )}
            <a href={socialLinks.github} target="_blank" rel="noreferrer">
              Find projects on GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
