import { Award } from 'lucide-react'
import { Section } from '../components/common/Section'
import { ExternalLink } from '../components/common/ExternalLink'
import { certifications } from '../data/certifications'

export function Certifications() {
  if (!certifications.length) return null

  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications and achievements">
      <div className="skills-grid">{certifications.map(({ title, issuer, issueDate, credential, image }) => (
        <article className="panel optional-card" key={`${issuer}-${title}`}>
          {image ? <img src={image.src} srcSet={image.srcSet} sizes="(max-width: 740px) 90vw, 360px"
            width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
            : <span className="section-icon"><Award size={20} aria-hidden="true" /></span>}
          <h3>{title}</h3><p>{issuer}</p>{issueDate && <p>{issueDate}</p>}
          {credential && <ExternalLink className="text-link" href={credential}>View credential</ExternalLink>}
        </article>
      ))}</div>
    </Section>
  )
}
