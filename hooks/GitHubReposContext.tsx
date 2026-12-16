import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { siteConfig } from '../data/config';
import type { GitHubRepo } from '../types';

export type GitHubReposStatus = 'loading' | 'ready' | 'error';

interface GitHubReposContextValue {
  repos: GitHubRepo[];
  status: GitHubReposStatus;
  retry: () => void;
}

const GitHubReposContext = createContext<GitHubReposContextValue | null>(null);
const requestCache = new Map<string, Promise<GitHubRepo[]>>();

function isGitHubRepo(value: unknown): value is GitHubRepo {
  if (!value || typeof value !== 'object') return false;

  const repo = value as Record<string, unknown>;
  let repositoryUrl: URL;
  try {
    repositoryUrl = new URL(String(repo.html_url));
  } catch {
    return false;
  }

  return (
    typeof repo.id === 'number' &&
    typeof repo.name === 'string' &&
    typeof repo.full_name === 'string' &&
    repositoryUrl.protocol === 'https:' &&
    repositoryUrl.hostname === 'github.com' &&
    (typeof repo.description === 'string' || repo.description === null) &&
    typeof repo.stargazers_count === 'number' &&
    typeof repo.forks_count === 'number' &&
    typeof repo.size === 'number' &&
    (typeof repo.language === 'string' || repo.language === null) &&
    (repo.topics === undefined || (Array.isArray(repo.topics) && repo.topics.every((topic) => typeof topic === 'string'))) &&
    typeof repo.created_at === 'string' &&
    typeof repo.updated_at === 'string' &&
    (typeof repo.homepage === 'string' || repo.homepage === null || repo.homepage === undefined) &&
    typeof repo.archived === 'boolean' &&
    typeof repo.fork === 'boolean'
  );
}

function loadPublicRepos(username: string): Promise<GitHubRepo[]> {
  const cachedRequest = requestCache.get(username);
  if (cachedRequest) return cachedRequest;

  const request = fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`,
    { headers: { Accept: 'application/vnd.github+json' } },
  ).then(async (response) => {
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const data: unknown = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
    return data
      .filter(isGitHubRepo)
      .filter((repo) => !repo.fork && !repo.archived && repo.size > 0)
      .map((repo) => ({ ...repo, topics: Array.isArray(repo.topics) ? repo.topics : [] }));
  });

  requestCache.set(username, request);
  void request.catch(() => {
    if (requestCache.get(username) === request) requestCache.delete(username);
  });
  return request;
}

export function GitHubReposProvider({ children }: { children: ReactNode }) {
  const { username } = siteConfig.github;
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<GitHubReposStatus>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setRepos([]);
    setStatus('loading');

    void loadPublicRepos(username)
      .then((nextRepos) => {
        if (!isCurrent) return;
        setRepos(nextRepos);
        setStatus('ready');
      })
      .catch(() => {
        if (isCurrent) setStatus('error');
      });

    return () => {
      isCurrent = false;
    };
  }, [username, attempt]);

  const retry = useCallback(() => {
    requestCache.delete(username);
    setAttempt((value) => value + 1);
  }, [username]);

  const value = useMemo(() => ({ repos, status, retry }), [repos, status, retry]);

  return <GitHubReposContext.Provider value={value}>{children}</GitHubReposContext.Provider>;
}

export function useGitHubRepos() {
  const context = useContext(GitHubReposContext);
  if (!context) throw new Error('useGitHubRepos must be used within GitHubReposProvider');
  return context;
}
