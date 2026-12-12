export type ProjectCategory =
  | 'Full-Stack Development'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'Management Systems'
  | 'UI/UX Design'

export type ProjectVisual = 'cinnamon' | 'habit' | 'fitpulse' | 'stock' | 'task' | 'waste'

export interface ProjectImage {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  srcSet?: string
}

export interface Project {
  slug: string
  name: string
  category: ProjectCategory
  categories?: ProjectCategory[]
  description: string
  problem?: string
  solution?: string
  features: string[]
  stack: string[]
  architecture?: { name: string; description: string }[]
  contribution?: string
  team?: boolean
  process?: string
  challenges?: string
  lessons?: string
  repository?: string
  language?: string
  demo?: string
  designUrl?: string
  images: ProjectImage[]
  visual: ProjectVisual
  featured?: boolean
  draft?: boolean
}

export interface CertificatePhoto {
  src: string
  width: number
  height: number
}

export interface EducationEntry {
  institute: string
  programme: string
  specialization?: string
  period?: string
  activities?: string[]
  researchInterests?: string[]
  certificate?: CertificatePhoto
}

export interface ExperienceEntry {
  role: string
  organization: string
  type: 'Internship' | 'Employment' | 'Freelance' | 'Teaching' | 'Academic project' | 'Volunteer'
  period?: string
  description: string
  skills?: string[]
  objectives?: string[]
  link?: string
}

export interface Certification {
  title: string
  issuer: string
  issueDate?: string
  credential?: string
  image?: ProjectImage
}

export interface ResearchEntry {
  title: string
  problem: string
  objectives: string[]
  solution: string
  technologies: string[]
  contribution?: string
  status: string
}

export interface SkillGroup {
  title: string
  technologies: string[]
  evidence?: string
}
