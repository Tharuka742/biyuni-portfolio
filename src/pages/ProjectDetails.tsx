import { Check, ExternalLink as ExternalIcon, Github } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ExternalLink } from '../components/common/ExternalLink'
import { Tags } from '../components/common/Tags'
import { ProjectGallery } from '../components/ui/ProjectGallery'
import { ProjectVisual } from '../components/ui/ProjectVisual'
import { profile } from '../data/profile'
import { visibleProjects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { useRouteHeading } from '../hooks/useRouteHeading'
import type { Project } from '../types/portfolio'
import NotFound from './NotFound'

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="panel detail-section"><h2>{title}</h2>{children}</section>
}

function Note({ children }: { children?: string }) {
  return children ? <p>{children}</p> : <p className="detail-placeholder">Details are pending for this case study.</p>
}

function CaseStudy({ project, index }: { project: Project; index: number }) {
  const heading = useRouteHeading(project.slug)
  const previous = visibleProjects[index - 1]
  const next = visibleProjects[index + 1]
  const path = `/projects/${project.slug}`

  usePageMeta(`${project.name} — ${profile.name}`, project.description, project.draft ? undefined : path)

  return (
    <article className="shell case-study">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/#projects">All projects</Link><span aria-hidden="true">/</span><span aria-current="page">Case study</span></nav>
      <header className="case-header">
        <div>
          <p className="eyebrow">{project.draft ? 'Draft / ' : ''}{project.category}</p>
          <h1 ref={heading} tabIndex={-1}>{project.name}</h1>
          <p className="case-intro">{project.description}</p>
          <Tags items={project.stack} />
          <div className="hero-actions">
            {project.repository && <ExternalLink className="button primary" href={project.repository}><Github size={18} aria-hidden="true" /> View repository</ExternalLink>}
            {project.designUrl && <ExternalLink className="button secondary" href={project.designUrl}><ExternalIcon size={17} aria-hidden="true" /> View design</ExternalLink>}
            {project.demo && <ExternalLink className="button secondary" href={project.demo}><ExternalIcon size={17} aria-hidden="true" /> Live demo</ExternalLink>}
          </div>
        </div>
        <ProjectVisual project={project} />
      </header>
      {project.draft && <p className="form-notice">This draft is available in local development. A verified source link is pending.</p>}
      <div className="detail-grid">
        <DetailSection title="Problem statement"><Note>{project.problem}</Note></DetailSection>
        <DetailSection title="Proposed solution"><Note>{project.solution}</Note></DetailSection>
        <DetailSection title="Key features">
          <ul className="project-features">{project.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
        </DetailSection>
        <DetailSection title="Technology stack">
          {project.stack.length ? <Tags items={project.stack} /> : <Note />}
        </DetailSection>
        <div className="detail-wide">
          <DetailSection title="System architecture">
            {project.architecture?.length ? <ol className="architecture">{project.architecture.map((item) => (
              <li key={item.name}><h3>{item.name}</h3><p>{item.description}</p></li>
            ))}</ol> : <Note />}
          </DetailSection>
        </div>
        <div className="detail-wide"><DetailSection title="Screenshots"><ProjectGallery images={project.images} /></DetailSection></div>
        <DetailSection title="Individual contribution">
          {project.team && <p className="eyebrow">Team project</p>}
          <Note>{project.contribution}</Note>
        </DetailSection>
        <DetailSection title="Development process"><Note>{project.process}</Note></DetailSection>
        <DetailSection title="Technical challenges"><Note>{project.challenges}</Note></DetailSection>
        <DetailSection title="Lessons learned"><Note>{project.lessons}</Note></DetailSection>
      </div>
      <nav className="case-navigation" aria-label="Related projects">
        {previous && <Link className="panel" to={`/projects/${previous.slug}`}><span className="eyebrow">Previous project</span><span>{previous.name}</span></Link>}
        {next && <Link className="panel" to={`/projects/${next.slug}`}><span className="eyebrow">Next project</span><span>{next.name}</span></Link>}
      </nav>
    </article>
  )
}

export default function ProjectDetails() {
  const { slug } = useParams()
  const index = visibleProjects.findIndex((project) => project.slug === slug)
  const project = visibleProjects[index]
  return project ? <CaseStudy project={project} index={index} /> : <NotFound />
}
