import type { SkillGroup } from '../types/portfolio'

const repository = 'https://github.com/Tharuka742'

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    technologies: ['JavaScript', 'Java', 'Kotlin', 'PHP'],
    evidence: repository,
  },
  {
    title: 'Frontend',
    technologies: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'],
    evidence: `${repository}/PAF_Project_SmartCampus`,
  },
  {
    title: 'Backend',
    technologies: ['Node.js', 'Express.js', 'Java Servlets', 'Spring Boot'],
    evidence: `${repository}/cinna-ceylon-management-system`,
  },
  {
    title: 'Databases',
    technologies: ['MongoDB', 'MySQL', 'SQL'],
    evidence: `${repository}/Task_Manager_Agent`,
  },
  {
    title: 'Mobile',
    technologies: ['Android Studio', 'Jetpack Navigation', 'WorkManager'],
    evidence: `${repository}/HabitMind_Wellness_App`,
  },
  {
    title: 'Development tools',
    technologies: ['Git', 'GitHub', 'Gradle'],
    evidence: `${repository}/HabitMind_Wellness_App`,
  },
  {
    title: 'Currently learning',
    technologies: ['Scalable MERN architecture', 'Applied AI', '3D for the web'],
  },
]
