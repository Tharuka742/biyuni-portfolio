import { BriefcaseBusiness } from 'lucide-react'
import { Section } from '../components/common/Section'
import { Tags } from '../components/common/Tags'
import { ExternalLink } from '../components/common/ExternalLink'
import { experience } from '../data/experience'

export function Experience() {
  if (!experience.length) return null

  return (
    <Section id="experience" eyebrow="Experience" title="Professional and academic work">
      <ol className="timeline">{experience.map((entry) => (
        <li className="timeline-item" key={`${entry.role}-${entry.organization}`}>
          <span className="timeline-marker"><BriefcaseBusiness size={17} aria-hidden="true" /></span>
          <article className="panel timeline-card">
            <p className="eyebrow">{entry.type}{entry.period && ` / ${entry.period}`}</p>
            <h3>{entry.role}</h3>
            <p className="timeline-organization">{entry.organization}</p>
            <p>{entry.description}</p>
            {entry.skills && <Tags items={entry.skills} label="Skills used" />}
            {!!entry.objectives?.length && (
              <div className="timeline-detail">
                <h4>Internship objectives</h4>
                <ul>{entry.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
              </div>
            )}
            {entry.link && <ExternalLink className="text-link" href={entry.link}>View group project</ExternalLink>}
          </article>
        </li>
      ))}</ol>
    </Section>
  )
}
