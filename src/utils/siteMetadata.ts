import { profile } from '../data/profile'

export const siteTitle = `${profile.name} — Software Developer Portfolio`
export const siteDescription = `Full-stack web applications, Android projects, and software development case studies by ${profile.name}.`

export function getSiteOrigin(value?: string) {
  if (!value) return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password) return url.origin
  } catch {
    return
  }
}
