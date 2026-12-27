import type { Profile } from '../types.js';
import { heroTech } from './hero-tech.js';

export const profile: Profile = {
  name: 'Alex Morgan',
  handle: 'alexmorgan',
  role: 'Full-Stack Software Engineer',
  tagline: 'Available for new opportunities',
  bio: 'A passionate Full-Stack Software Engineer with 5+ years of experience crafting scalable, elegant digital products. I turn complex problems into beautiful, performant solutions using modern web technologies.',
  email: 'alex@morgan.dev',
  phone: '+1 (415) 555-1234',
  location: 'San Francisco, CA',
  yearsExperience: 5,
  available: true,
  resumeUrl: '#',
  avatarUrl: '',
  siteUrl: '',
  seoTitle: '',
  seoDescription: '',
  seoKeywords: '',
  ogImage: '',
  heroTech,
  roles: [
    'Full-Stack Developer',
    'Software Engineer',
    'UI/UX Enthusiast',
    'Cloud Architect',
    'Open Source Contributor',
  ],
  social: [
    { label: 'GitHub', icon: 'fab fa-github', url: '#' },
    { label: 'LinkedIn', icon: 'fab fa-linkedin-in', url: '#' },
    { label: 'Twitter', icon: 'fab fa-twitter', url: '#' },
    { label: 'Dev.to', icon: 'fab fa-dev', url: '#' },
  ],
  stats: [
    { label: 'Projects', value: 50 },
    { label: 'Happy Clients', value: 30 },
    { label: 'Awards', value: 15 },
  ],
  highlights: [
    { label: 'Name', value: 'Alex Morgan', icon: 'fas fa-user' },
    { label: 'Email', value: 'alex@morgan.dev', icon: 'fas fa-envelope' },
    { label: 'Location', value: 'San Francisco, CA', icon: 'fas fa-map-marker-alt' },
    { label: 'Experience', value: '5+ Years', icon: 'fas fa-briefcase' },
  ],
};
