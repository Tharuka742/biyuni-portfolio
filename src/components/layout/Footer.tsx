import { ChevronUp, Github, Linkedin } from 'lucide-react'
import { Link } from 'react-router'
import { profile } from '../../data/profile'
import { footerNavigation } from '../../utils/navigation'
import { ExternalLink } from '../common/ExternalLink'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <Brand />
          <nav className="footer-links" aria-label="Footer navigation">
            {footerNavigation.map(({ id, label }) => <Link key={id} to={`/#${id}`}>{label}</Link>)}
          </nav>
          <div className="footer-actions">
            <ExternalLink className="icon-button" href={profile.github} aria-label="GitHub profile"><Github size={18} aria-hidden="true" /></ExternalLink>
            {profile.linkedin && <ExternalLink className="icon-button" href={profile.linkedin} aria-label="LinkedIn profile"><Linkedin size={18} aria-hidden="true" /></ExternalLink>}
            <button className="icon-button" type="button" aria-label="Back to top"
              onClick={() => {
                window.scrollTo({ top: 0 })
                document.getElementById('main-content')?.focus({ preventScroll: true })
              }}><ChevronUp size={20} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Designed and developed with React and TypeScript.</p>
        </div>
      </div>
    </footer>
  )
}
