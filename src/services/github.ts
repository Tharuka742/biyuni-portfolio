import { profile } from '../data/profile'

interface GitHubRepository {
  id: number
  name: string
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
}

interface GitHubActivity {
  publicRepos: number
  repositories: GitHubRepository[]
}

export class GitHubRequestError extends Error {
  constructor(public readonly rateLimited: boolean) {
    super(rateLimited ? 'GitHub’s API limit was reached.' : 'Live GitHub activity is temporarily unavailable.')
  }
}

const api = `https://api.github.com/users/${encodeURIComponent(profile.githubHandle)}`
let cache: { data: GitHubActivity; expiresAt: number } | undefined

async function request<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) {
    throw new GitHubRequestError(response.status === 429
      || (response.status === 403 && (response.headers.get('X-RateLimit-Remaining') === '0'
        || response.headers.has('Retry-After'))))
  }
  return response.json() as Promise<T>
}

export async function getGitHubActivity(signal: AbortSignal): Promise<GitHubActivity> {
  if (cache && cache.expiresAt > Date.now()) return cache.data

  const [user, repositories] = await Promise.all([
    request<{ public_repos: number }>(api, signal),
    request<GitHubRepository[]>(`${api}/repos?sort=updated&direction=desc&per_page=20&type=owner`, signal),
  ])

  const data = {
    publicRepos: user.public_repos,
    repositories: repositories.filter((repo) => !/IT\d{7,}/i.test(repo.name)).slice(0, 6),
  }
  cache = { data, expiresAt: Date.now() + 5 * 60 * 1000 }
  return data
}
