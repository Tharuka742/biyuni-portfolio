import { GraduationCap } from 'lucide-react'
import { Section } from '../components/common/Section'
import { CertificateViewer } from '../components/ui/CertificateViewer'
import { education } from '../data/profile'

export function Education() {
  if (!education.length) return null

  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <ol className="timeline">
        {education.map((entry) => (
          <li className="timeline-item" key={`${entry.institute}-${entry.programme}`}>
            <span className="timeline-marker"><GraduationCap size={18} aria-hidden="true" /></span>
            <article className="panel timeline-card">
              {entry.period && <p className="eyebrow">{entry.period}</p>}
              <h3>{entry.programme}</h3>
              <p>{entry.institute}</p>
              {entry.specialization && <p>{entry.specialization}</p>}
              {!!entry.activities?.length && <div className="timeline-detail"><h4>Relevant coursework</h4>
                <ul>{entry.activities.map((item) => <li key={item}>{item}</li>)}</ul></div>}
              {!!entry.researchInterests?.length && <div className="timeline-detail"><h4>Research interests</h4>
                <ul>{entry.researchInterests.map((item) => <li key={item}>{item}</li>)}</ul></div>}
              {entry.certificate && <CertificateViewer title={entry.programme} photo={entry.certificate} />}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
