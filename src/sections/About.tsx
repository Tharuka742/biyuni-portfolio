import { BookOpen, Boxes, Compass, Sparkles, Waypoints } from 'lucide-react'
import { Link } from 'react-router'
import { esoftEducation, profile } from '../data/profile'
import { Section } from '../components/common/Section'

const diplomaNames = new Intl.ListFormat('en', { type: 'conjunction' })
  .format(esoftEducation.diplomas.map(({ programme }) => programme))

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Where I’m headed">
      <div className="about-grid">
        <article className="panel about-main">
          <span className="section-icon"><Waypoints size={22} aria-hidden="true" /></span>
          <h3>Hey, I’m {profile.name.split(' ')[0]}.</h3>
          <p>{profile.bio}</p>
          {profile.philosophy && <p>{profile.philosophy}</p>}
        </article>
        <article className="panel about-card">
          <span className="section-icon"><BookOpen size={20} aria-hidden="true" /></span>
          <h3>Academic background</h3>
          <p>{profile.academicBackground}</p>
          <p>At {esoftEducation.institute}, I completed the {diplomaNames}.</p>
          <Link className="text-link about-education-link" to="/#education">View diplomas</Link>
        </article>
        <article className="panel about-card">
          <span className="section-icon"><Boxes size={20} aria-hidden="true" /></span>
          <h3>Current focus</h3><p>{profile.focus}</p>
        </article>
        <article className="panel about-card">
          <span className="section-icon"><Compass size={20} aria-hidden="true" /></span>
          <h3>Career direction</h3><p>{profile.careerObjective}</p>
        </article>
        <article className="panel about-card">
          <span className="section-icon"><Sparkles size={20} aria-hidden="true" /></span>
          <h3>Creative interests</h3><p>{profile.interests}</p>
        </article>
      </div>
    </Section>
  )
}
