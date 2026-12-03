import { Section } from '../components/common/Section'
import { Tags } from '../components/common/Tags'
import { research } from '../data/profile'

export function Research() {
  if (!research.length) return null

  return (
    <Section id="research" eyebrow="Research" title="Research and innovation">
      <div className="skills-grid">{research.map((entry) => (
        <article className="panel optional-card" key={entry.title}>
          <p className="eyebrow">{entry.status}</p>
          <h3>{entry.title}</h3>
          <h4>Research problem</h4><p>{entry.problem}</p>
          <h4>Objectives</h4><ul className="detail-list">{entry.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
          <h4>Proposed solution</h4><p>{entry.solution}</p>
          {entry.contribution && <><h4>Individual contribution</h4><p>{entry.contribution}</p></>}
          <Tags items={entry.technologies} />
        </article>
      ))}</div>
    </Section>
  )
}
