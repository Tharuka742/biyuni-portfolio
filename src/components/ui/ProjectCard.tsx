import { Check, ExternalLink as ExternalIcon, Github } from 'lucide-react'
import { Link } from 'react-router'
import type { Project } from '../../types/portfolio'
import { ExternalLink } from '../common/ExternalLink'
import { Tags } from '../common/Tags'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`panel project-card${project.featured ? ' flagship' : ''}`} aria-labelledby={`name-${project.slug}`}>
      <Link className="project-visual-link" to={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}>
        <ProjectVisual project={project} />
      </Link>
      <div className="project-content">
        <p className="project-category">{project.featured ? 'Featured project / ' : project.draft ? 'Draft / ' : ''}{project.category}</p>
        <h3 id={`name-${project.slug}`}>{project.name}</h3>
        <p>{project.description}</p>
        <Tags items={project.stack} />
        <ul className="project-features">
          {project.features.map((feature) => <li key={feature}><Check size={15} aria-hidden="true" /> {feature}</li>)}
        </ul>
        <div className="project-actions">
          <Link className="button secondary" to={`/projects/${project.slug}`}
            aria-label={`View project details for ${project.name}`}>View project details</Link>
          {project.repository && <ExternalLink className="icon-button" href={project.repository}
            aria-label={`${project.name} on GitHub`}><Github size={18} aria-hidden="true" /></ExternalLink>}
          {project.designUrl && <ExternalLink className="button secondary" href={project.designUrl}>
            <ExternalIcon size={16} aria-hidden="true" /> View design</ExternalLink>}
          {project.demo && <ExternalLink className="button secondary" href={project.demo}>
            <ExternalIcon size={16} aria-hidden="true" /> Live demo</ExternalLink>}
        </div>
      </div>
    </article>
  )
}
