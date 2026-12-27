import type { Experience } from '../types.js';

export const experience: Experience[] = [
  {
    id: 'technova',
    period: '2023 — Present',
    role: 'Senior Software Engineer',
    company: 'TechNova Inc.',
    companyAccent: 'text-brand-400',
    icon: 'fas fa-laptop-code',
    gradient: 'from-brand-500 to-cyan-500',
    type: 'Full-time',
    mode: 'Remote',
    description:
      'Leading development of scalable microservices architecture serving 2M+ users. Mentoring junior developers and driving technical decisions across the platform.',
    tags: ['React', 'Node.js', 'AWS', 'Kubernetes'],
  },
  {
    id: 'pixelcraft',
    period: '2021 — 2023',
    role: 'Full-Stack Developer',
    company: 'PixelCraft Studios',
    companyAccent: 'text-cyan-400',
    icon: 'fas fa-code',
    gradient: 'from-cyan-500 to-brand-500',
    type: 'Full-time',
    mode: 'Hybrid',
    description:
      'Built and shipped 15+ production applications. Implemented CI/CD pipelines reducing deployment time by 60%. Collaborated with design teams on UX improvements.',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'startuphub',
    period: '2019 — 2021',
    role: 'Junior Developer',
    company: 'StartupHub',
    companyAccent: 'text-pink-400',
    icon: 'fas fa-seedling',
    gradient: 'from-brand-500 to-pink-500',
    type: 'Full-time',
    mode: 'On-site',
    description:
      'Started my professional journey building web applications. Learned agile methodologies and collaborated in cross-functional teams to deliver features on time.',
    tags: ['JavaScript', 'Vue.js', 'Laravel', 'MySQL'],
  },
  {
    id: 'codelabs',
    period: '2018 — 2019',
    role: 'Software Engineering Intern',
    company: 'CodeLabs Academy',
    companyAccent: 'text-yellow-400',
    icon: 'fas fa-graduation-cap',
    gradient: 'from-yellow-500 to-orange-500',
    type: 'Internship',
    mode: '',
    description:
      'Hands-on internship focusing on modern web development fundamentals. Contributed to internal tools and learned best practices in software engineering.',
    tags: ['HTML/CSS', 'Python', 'Git'],
  },
];
