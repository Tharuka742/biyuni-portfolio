import { GitFork, Github, Star } from 'lucide-react'
import { Section } from '../components/common/Section'
import { ExternalLink } from '../components/common/ExternalLink'
import { profile } from '../data/profile'
import { visibleProjects } from '../data/projects'
import { useGitHubActivity } from '../hooks/useGitHubActivity'

const formatDate = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export function GitHub() {
  const { state, retry } = useGitHubActivity()

  return (
    <Section id="github" eyebrow="GitHub" title="Repository activity" description="Recently updated public repositories and their activity on GitHub.">
      <div className="panel github-panel">
        <div className="github-toolbar">
          <ExternalLink className="github-profile" href={profile.github}>
            <span className="section-icon"><Github size={22} aria-hidden="true" /></span>
            <span>@{profile.githubHandle}</span>
          </ExternalLink>
          {state.status === 'success' && <span className="tag">{state.data.publicRepos} public {state.data.publicRepos === 1 ? 'repository' : 'repositories'}</span>}
        </div>
        {state.status === 'loading' && (
          <div className="github-repos" role="status" aria-label="Loading GitHub activity">
            {[0, 1, 2].map((index) => <div className="repo-skeleton" aria-hidden="true" key={index}><div className="skeleton" /><div className="skeleton" /></div>)}
          </div>
        )}
        {state.status === 'error' && (
          <>
            <div className="github-notice" role="status">
              <p>{state.message} Showing selected repositories.</p>
              {!state.rateLimited && <button type="button" className="button secondary" onClick={retry}>Try again</button>}
            </div>
            <ul className="github-repos">{visibleProjects.map((project) => project.repository && (
              <li className="repo-card" key={project.slug}>
                <ExternalLink href={project.repository}>{project.name}</ExternalLink>
                {project.language && <span className="repo-language">{project.language}</span>}
              </li>
            ))}</ul>
          </>
        )}
        {state.status === 'success' && (state.data.repositories.length ? (
          <ul className="github-repos">{state.data.repositories.map((repo) => (
            <li className="repo-card" key={repo.id}>
              <ExternalLink href={repo.html_url}>{repo.name}</ExternalLink>
              <div className="repo-meta">
                {repo.language && <span className="repo-language">{repo.language}</span>}
                <span title="Stars"><Star size={14} aria-hidden="true" /><span className="sr-only">Stars </span>{repo.stargazers_count}</span>
                <span title="Forks"><GitFork size={14} aria-hidden="true" /><span className="sr-only">Forks </span>{repo.forks_count}</span>
              </div>
              <time dateTime={repo.updated_at}>Updated {formatDate.format(new Date(repo.updated_at))}</time>
            </li>
          ))}</ul>
        ) : <p className="github-notice" role="status">There are no public repositories to display here.</p>)}
      </div>
    </Section>
  )
}
