import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, description, children, className = '' }: SectionProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${className}`}>
      <div className="shell">
        <m.div className="section-heading" initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.36 }}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {description && <p className="section-description">{description}</p>}
        </m.div>
        {children}
      </div>
    </section>
  )
}
