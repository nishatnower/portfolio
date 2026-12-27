import type { Certification } from '../types.js';

export const certifications: Certification[] = [
  {
    id: 'aws-solutions-architect',
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2022',
    description:
      'Professional certification validating expertise in designing distributed systems on AWS, including compute, storage, networking, and security best practices.',
    imageUrl: '',
    credentialUrl: '',
    credentialId: '',
    skills: ['AWS', 'Cloud Architecture', 'Security'],
    icon: 'fab fa-aws',
    gradient: 'from-orange-500 to-yellow-500',
  },
  {
    id: 'google-cloud-developer',
    title: 'Professional Cloud Developer',
    issuer: 'Google Cloud',
    date: '2021',
    description:
      'Certified in building scalable, highly available applications using Google-recommended practices and tools on Google Cloud Platform.',
    imageUrl: '',
    credentialUrl: '',
    credentialId: '',
    skills: ['Google Cloud', 'GKE', 'Cloud Build'],
    icon: 'fab fa-google',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'certified-kubernetes-administrator',
    title: 'Certified Kubernetes Administrator',
    issuer: 'CNCF / Linux Foundation',
    date: '2023',
    description:
      'Advanced certification in Kubernetes administration, covering cluster architecture, installation, configuration, and troubleshooting.',
    imageUrl: '',
    credentialUrl: '',
    credentialId: '',
    skills: ['Kubernetes', 'Linux', 'Containers'],
    icon: 'fas fa-dharmachakra',
    gradient: 'from-blue-600 to-brand-500',
  },
];
