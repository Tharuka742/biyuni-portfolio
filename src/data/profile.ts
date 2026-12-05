import type { EducationEntry, ResearchEntry } from '../types/portfolio'

interface Profile {
  name: string
  githubHandle: string
  github: string
  facebook?: string
  linkedin?: string
  email?: string
  cv?: string
  greeting: string
  titles: string[]
  portrait: {
    src: string
    srcSet?: string
    alt: string
    width: number
    height: number
  }
  contactIntro: string
  intro: string
  footerIntro: string
  bio: string
  academicBackground: string
  focus: string
  interests: string
  careerObjective: string
  philosophy?: string
}

export const profile: Profile = {
  name: 'Biyuni Tharuka',
  githubHandle: 'Tharuka742',
  github: 'https://github.com/Tharuka742',
  facebook: 'https://www.facebook.com/share/1Fzj3xxsfA/',
  linkedin: 'https://www.linkedin.com/in/biyuni-tharuka-386b74341/',
  // email: 'hello@example.com',
  // cv: '/documents/biyuni-tharuka-cv.pdf',
  greeting: 'Hey, I’m',
  titles: ['Aspiring Software Engineer', 'Full-Stack Developer', 'Mobile App Developer'],
  portrait: {
    src: '/images/biyuni-portrait-1080.webp',
    srcSet: '/images/biyuni-portrait-540.webp 540w, /images/biyuni-portrait-1080.webp 1080w',
    alt: 'Portrait of Biyuni Tharuka',
    width: 1080,
    height: 1080,
  },
  contactIntro: 'I’m open to talking about software engineering opportunities, open-source collaboration, and development projects.',
  intro: 'I build full-stack web applications and Android experiences, from the data and workflows underneath to the interfaces people use.',
  footerIntro: 'I build full-stack web applications and Android apps.',
  bio: 'I’m an undergraduate at SLIIT with an interest in how backend systems and interfaces work together. My projects span web management systems, Android development, and interface design.',
  academicBackground: 'Undergraduate studies at SLIIT, including coursework in mobile application development and application frameworks.',
  focus: 'I’m currently exploring how to structure and scale full-stack MERN applications.',
  interests: 'I’m interested in applying AI and immersive 3D techniques to web experiences.',
  careerObjective: 'I’m interested in software engineering opportunities and collaborating on open-source and web application projects.',
  // philosophy: 'Add your personal approach to solving engineering problems.',
}

export const esoftEducation = {
  institute: 'ESOFT Metro Campus',
  diplomas: [
    {
      programme: 'Assured Diploma in Information Technology (DITEC)',
      period: 'Completed May 2024',
      certificate: { src: '/images/education/esoft-ditec.jpg', width: 816, height: 1024 },
    },
    {
      programme: 'Diploma in English',
      period: 'Completed 2 October 2023',
      certificate: { src: '/images/education/esoft-english.jpg', width: 1134, height: 1503 },
    },
  ] satisfies Omit<EducationEntry, 'institute'>[],
}

export const education: EducationEntry[] = [
  {
    institute: 'Sri Lanka Institute of Information Technology (SLIIT)',
    programme: 'Undergraduate studies',
    activities: ['IT2010 Mobile Application Development', 'Programming Application Frameworks'],
    // specialization: 'Add your verified specialization',
    // period: 'Add your academic period',
    // researchInterests: ['Add a verified research interest'],
  },
  ...esoftEducation.diplomas.map((diploma) => ({ ...diploma, institute: esoftEducation.institute })),
]

export const research: ResearchEntry[] = []
