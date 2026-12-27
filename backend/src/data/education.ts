import type { Education } from '../types.js';

export const education: Education[] = [
  {
    id: 'stanford',
    period: '2015 — 2019',
    title: 'B.S. Computer Science',
    institution: 'Stanford University',
    icon: 'fas fa-university',
    accent: 'text-brand-400',
    gradient: 'from-brand-500 to-cyan-500',
    description:
      'Focused on algorithms, data structures, and software engineering principles. Graduated with honors and completed a senior thesis on distributed systems.',
    footerLabel: 'CGPA',
    footerValue: '3.92 / 4.0',
  },
  {
    id: 'aws',
    period: '2022',
    title: 'AWS Solutions Architect',
    institution: 'Amazon Web Services',
    icon: 'fas fa-certificate',
    accent: 'text-cyan-400',
    gradient: 'from-cyan-500 to-brand-500',
    description:
      'Professional certification validating expertise in designing distributed systems on AWS. Covered compute, storage, networking, and security best practices.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
  {
    id: 'gcp',
    period: '2021',
    title: 'Professional Cloud Developer',
    institution: 'Google Cloud',
    icon: 'fab fa-google',
    accent: 'text-pink-400',
    gradient: 'from-pink-500 to-brand-500',
    description:
      'Certified in building scalable, highly available applications using Google-recommended practices and tools on Google Cloud Platform.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
  {
    id: 'cka',
    period: '2023',
    title: 'Certified Kubernetes Admin',
    institution: 'CNCF / Linux Foundation',
    icon: 'fas fa-shield-alt',
    accent: 'text-yellow-400',
    gradient: 'from-yellow-500 to-orange-500',
    description:
      'Advanced certification in Kubernetes administration, covering cluster architecture, installation, configuration, and troubleshooting.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
];
