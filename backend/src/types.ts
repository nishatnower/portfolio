export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'devops'
  | 'tools';

export type ProjectCategory = 'web' | 'mobile' | 'ai' | 'saas';

export interface HeroTech {
  name: string;
  icon: string;
  color: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  yearsExperience: number;
  available: boolean;
  resumeUrl: string;
  avatarUrl: string;
  siteUrl: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogImage: string;
  heroTech: HeroTech[];
  social: { label: string; icon: string; url: string }[];
  roles: string[];
  stats: { label: string; value: number, suffix?: string }[];
  highlights: { label: string; value: string; icon: string }[];
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
  level: number;
  category: SkillCategory;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  accent: string;
  items: { name: string; level: number }[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  gradient: string;
  icon: string;
  imageUrl?: string;
  featured: boolean;
  github: string;
  demo: string;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  companyAccent: string;
  icon: string;
  gradient: string;
  type: string;
  mode: string;
  description: string;
  tags: string[];
}

export interface Education {
  id: string;
  period: string;
  title: string;
  institution: string;
  icon: string;
  accent: string;
  gradient: string;
  description: string;
  footerLabel: string;
  footerValue: string;
  footerIcon?: string;
}

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'code'; language: string; code: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'image'; src: string; alt?: string; caption?: string };

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  categoryIcon: string;
  categoryAccent: string;
  date: string;
  readTime: string;
  gradient: string;
  icon: string;
  author: string;
  url: string;
  imageUrl?: string;
  tags: string[];
  content: ContentBlock[];
  contentHtml?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  imageUrl?: string;
  credentialUrl?: string;
  credentialId?: string;
  skills?: string[];
  icon: string;
  gradient: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface Repo {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: string;
  forks: string;
  url: string;
  visibility: 'Public' | 'Private';
}

export interface GithubStats {
  handle: string;
  role: string;
  repos: string;
  stars: string;
  followers: string;
  contributions: string;
  profileUrl: string;
  contributionsLastYear: string;
  graph: number[];
  sectionEyebrow: string;
  sectionTitle: string;
  sectionHighlight: string;
  sectionSubtitle: string;
  activityTitle: string;
  profileLabel: string;
  reposLabel: string;
  starsLabel: string;
  followersLabel: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: Skill[];
  skillGroups: SkillGroup[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  blog: BlogPost[];
  repos: Repo[];
  github: GithubStats;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
