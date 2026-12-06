import { ChevronUp, Mail } from 'lucide-react'
import { Link } from 'react-router'
import { profile } from '../../data/profile'
import { socialProfiles } from '../../data/socialProfiles'
import { footerNavigation } from '../../utils/navigation'
import { ExternalLink } from '../common/ExternalLink'
import { AmbientBubbles } from '../ui/AmbientBubbles'

export function Footer() {
  return (
    <footer className="site-footer">
      <AmbientBubbles />
      <div className="shell">
        <div className="footer-main">
          <div className="footer-identity">
            <h2 className="footer-name">{profile.name}</h2>
            <p>{profile.footerIntro}</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="footer-heading">Quick links</h2>
            <ul className="footer-links">
              {footerNavigation.map(({ id, label }) => (
                <li key={id}><Link to={`/#${id}`}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <section aria-labelledby="footer-connect-title">
            <h2 className="footer-heading" id="footer-connect-title">Connect with me</h2>
            <div className="footer-socials">
              {socialProfiles.map(({ name, href, Icon }) => href && (
                <ExternalLink key={name} className="icon-button" href={href} aria-label={`${name} profile`}>
                  <Icon size={19} aria-hidden="true" />
                </ExternalLink>
              ))}
              {profile.email && (
                <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email me">
                  <Mail size={19} aria-hidden="true" />
                </a>
              )}
            </div>
          </section>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <button className="footer-top" type="button" onClick={() => {
            window.scrollTo({ top: 0 })
            document.getElementById('main-content')?.focus({ preventScroll: true })
          }}>
            Back to top <ChevronUp size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
