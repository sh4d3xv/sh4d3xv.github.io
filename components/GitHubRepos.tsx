import { ArrowUpRight, Github, GitFork, Star } from 'lucide-react';
import { siteConfig } from '../data/config';
import { socialLinks } from '../data/social';
import { useGitHubRepos } from '../hooks/GitHubReposContext';
import { SectionHeading } from './SectionHeading';
import { stagger } from '../lib/motion';

export function GitHubRepos() {
  const { github } = siteConfig;
  const { repos, status, retry } = useGitHubRepos();
  const recentRepos = repos.slice(0, 3);

  return (
    <section id="github" className="github-section" aria-labelledby="github-title">
      <div className="page-width">
        <div className="github-header">
          <SectionHeading
            id="github-title"
            title="Recent repositories."
            description="Pulled live from the GitHub API."
          />
          <a className="github-profile-link" href={socialLinks.github} target="_blank" rel="noreferrer">
            <Github size={16} aria-hidden="true" /><span>@{github.username}</span><ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        {status === 'loading' && <div className="github-fallback" role="status"><p>Checking public repositories on GitHub…</p></div>}
        {status === 'error' && (
          <div className="github-fallback" role="status">
            <p>Couldn’t load repositories from GitHub right now.</p>
            <div className="github-fallback-actions">
              <button className="github-retry" type="button" onClick={retry}>Try again</button>
              <a href={socialLinks.github} target="_blank" rel="noreferrer">Visit the profile <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </div>
        )}
        {status === 'ready' && recentRepos.length === 0 && (
          <div className="github-fallback">
            <p>No public repositories to show yet.</p>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">Visit the profile <ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        )}
        {status === 'ready' && recentRepos.length > 0 && (
          <div className="github-repo-grid">
            {recentRepos.map((repo, index) => (
              <a
                key={repo.id}
                className="github-repo"
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                style={stagger(index, 70)}
              >
                <div className="github-repo-heading">
                  <Github size={15} aria-hidden="true" />
                  <h3>{repo.name}</h3>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </div>
                <p>{repo.description || 'No description added yet.'}</p>
                <div className="github-repo-meta">
                  {repo.language && <span><i aria-hidden="true" />{repo.language}</span>}
                  <span><Star size={12} aria-hidden="true" />{repo.stargazers_count}<span className="sr-only"> stars</span></span>
                  <span><GitFork size={12} aria-hidden="true" />{repo.forks_count}<span className="sr-only"> forks</span></span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
