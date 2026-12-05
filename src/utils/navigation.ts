import { education, research } from '../data/profile'
import { certifications } from '../data/certifications'
import { experience } from '../data/experience'

export const primaryNavigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  ...(education.length ? [{ id: 'education', label: 'Education' }] : []),
  ...(experience.length ? [{ id: 'experience', label: 'Experience' }] : []),
  { id: 'contact', label: 'Contact' },
]

export const footerNavigation = [
  ...primaryNavigation.slice(0, -1),
  { id: 'github', label: 'GitHub activity' },
  ...(certifications.length ? [{ id: 'certifications', label: 'Certifications' }] : []),
  ...(research.length ? [{ id: 'research', label: 'Research' }] : []),
  { id: 'contact', label: 'Contact' },
]
