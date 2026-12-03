import { BriefcaseBusiness } from 'lucide-react'
import { Section } from '../components/common/Section'
import { ExternalLink } from '../components/common/ExternalLink'
import { experience } from '../data/experience'

export function Experience() {
  if (!experience.length) return null

  return (
    <Section id="experience" eyebrow="Experience" title="Collaborative work">
      <ol className="timeline">{experience.map((entry) => (
        <li className="timeline-item" key={`${entry.role}-${entry.organization}`}>
          <span className="timeline-marker"><BriefcaseBusiness size={17} aria-hidden="true" /></span>
          <article className="panel timeline-card">
            <p className="eyebrow">{entry.type}{entry.period && ` / ${entry.period}`}</p>
            <h3>{entry.role}</h3>
            <p className="timeline-organization">{entry.organization}</p>
            <p>{entry.description}</p>
            {entry.link && <ExternalLink className="text-link" href={entry.link}>View group project</ExternalLink>}
          </article>
        </li>
      ))}</ol>
    </Section>
  )
}
