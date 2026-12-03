import { Atom, Braces, CodeXml, Database, GitBranch, Layers3, Monitor, Server, Smartphone, Sparkles } from 'lucide-react'
import { Section } from '../components/common/Section'
import { ExternalLink } from '../components/common/ExternalLink'
import { skills } from '../data/skills'

const groupIcons = [Braces, Monitor, Server, Database, Smartphone, GitBranch]
const marks: Record<string, string> = {
  JavaScript: 'JS', Java: 'Jv', Kotlin: 'Kt', PHP: 'php', HTML5: 'H5', CSS3: 'C3',
  'Tailwind CSS': 'tw', 'Node.js': '⬡', 'Express.js': 'ex', 'Spring Boot': 'Sb',
  MongoDB: 'Mo', MySQL: 'My', SQL: 'SQL', 'Android Studio': 'An', Gradle: 'Gr', Git: 'Git', GitHub: 'GH',
}

export function Skills() {
  const learning = skills.filter((group) => !group.evidence)
  const established = skills.filter((group) => group.evidence)

  return (
    <Section id="skills" eyebrow="Technical skills" title="My development toolkit"
      description="The languages, frameworks, and tools used in my web and mobile projects.">
      <div className="skills-grid">
        {established.map((group, index) => {
          const Icon = groupIcons[index] ?? Layers3
          return (
            <article key={group.title} className="panel skill-card">
              <h3><Icon size={19} aria-hidden="true" /> {group.title}</h3>
              <ul className="skill-list">{group.technologies.map((technology) => (
                <li key={technology}>
                  <span className="technology-mark" aria-hidden="true">
                    {technology === 'React' ? <Atom size={16} /> : marks[technology] ?? <CodeXml size={15} />}
                  </span>{technology}
                </li>
              ))}</ul>
              {group.evidence && <ExternalLink className="text-link skill-evidence" href={group.evidence}>Related work<span className="sr-only"> for {group.title}</span></ExternalLink>}
            </article>
          )
        })}
      </div>
      {learning.map((group) => (
        <article className="panel learning-card" key={group.title}>
          <h3><Sparkles size={19} aria-hidden="true" /> {group.title}</h3>
          <ul className="tag-list">{group.technologies.map((item) => <li className="tag" key={item}>{item}</li>)}</ul>
        </article>
      ))}
    </Section>
  )
}
