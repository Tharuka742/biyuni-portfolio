import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { FolderOpen } from 'lucide-react'
import { projectCategories, visibleProjects } from '../data/projects'
import type { ProjectCategory } from '../types/portfolio'
import { Section } from '../components/common/Section'
import { ProjectCard } from '../components/ui/ProjectCard'

type Filter = ProjectCategory | 'All projects'
const filters: Filter[] = ['All projects', ...projectCategories]

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All projects')
  const reduceMotion = useReducedMotion()
  const displayed = visibleProjects.filter((project) => filter === 'All projects'
    || project.category === filter || project.categories?.includes(filter))

  return (
    <Section id="projects" eyebrow="Selected work" title="Featured projects"
      description="Explore the applications, systems, and design concepts behind my development work.">
      <div className="project-toolbar">
        <div className="filters" role="group" aria-label="Filter projects by category">
          {filters.map((category) => <button type="button" key={category} aria-pressed={category === filter}
            onClick={() => setFilter(category)}>{category}</button>)}
        </div>
        <span className="filter-count" aria-live="polite">{displayed.length} {displayed.length === 1 ? 'project' : 'projects'}</span>
      </div>
      {displayed.length ? (
        <m.div key={filter} className="projects-grid" initial={reduceMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.23 }}>
          {displayed.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </m.div>
      ) : (
        <div className="panel empty-state">
          <FolderOpen size={23} aria-hidden="true" />
          <p>No projects are published in this category yet.</p>
          <button className="button secondary" type="button" onClick={() => setFilter('All projects')}>Show all projects</button>
        </div>
      )}
    </Section>
  )
}
