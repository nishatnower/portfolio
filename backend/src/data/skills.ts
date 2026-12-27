import type { Skill, SkillGroup } from '../types.js';

export const skills: Skill[] = [
  { name: 'React', icon: 'devicon-react-original', color: 'text-cyan-400', level: 95, category: 'frontend' },
  { name: 'Next.js', icon: 'devicon-nextjs-original', color: 'text-white', level: 92, category: 'frontend' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain', color: 'text-blue-400', level: 95, category: 'frontend' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain', color: 'text-yellow-400', level: 98, category: 'frontend' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-original', color: 'text-cyan-400', level: 98, category: 'frontend' },
  { name: 'Vue.js', icon: 'devicon-vuejs-plain', color: 'text-green-400', level: 80, category: 'frontend' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain', color: 'text-green-500', level: 92, category: 'backend' },
  { name: 'Express', icon: 'devicon-express-original', color: 'text-white', level: 90, category: 'backend' },
  { name: 'Python', icon: 'devicon-python-plain', color: 'text-yellow-400', level: 90, category: 'backend' },
  { name: 'Go', icon: 'devicon-go-original-wordmark', color: 'text-cyan-400', level: 80, category: 'backend' },
  { name: 'Rust', icon: 'devicon-rust-original', color: 'text-orange-400', level: 65, category: 'backend' },
  { name: 'GraphQL', icon: 'devicon-graphql-plain', color: 'text-pink-400', level: 85, category: 'backend' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain', color: 'text-green-500', level: 88, category: 'database' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', color: 'text-blue-400', level: 90, category: 'database' },
  { name: 'Redis', icon: 'devicon-redis-plain', color: 'text-red-500', level: 82, category: 'database' },
  { name: 'MySQL', icon: 'devicon-mysql-plain', color: 'text-blue-500', level: 85, category: 'database' },
  { name: 'Docker', icon: 'devicon-docker-plain', color: 'text-blue-400', level: 88, category: 'devops' },
  { name: 'Kubernetes', icon: 'devicon-kubernetes-plain', color: 'text-blue-500', level: 80, category: 'devops' },
  { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark', color: 'text-orange-400', level: 85, category: 'devops' },
  { name: 'Git', icon: 'devicon-git-plain', color: 'text-orange-500', level: 95, category: 'tools' },
  { name: 'Figma', icon: 'devicon-figma-plain', color: 'text-pink-400', level: 75, category: 'tools' },
  { name: 'Linux', icon: 'devicon-linux-plain', color: 'text-yellow-400', level: 85, category: 'tools' },
  { name: 'Jest', icon: 'devicon-jest-plain', color: 'text-red-400', level: 88, category: 'tools' },
  { name: 'Webpack', icon: 'devicon-webpack-plain', color: 'text-blue-400', level: 80, category: 'tools' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'core-languages',
    title: 'Core Languages',
    icon: 'fas fa-code',
    accent: 'text-brand-400',
    items: [
      { name: 'JavaScript / TypeScript', level: 95 },
      { name: 'Python', level: 90 },
      { name: 'Go', level: 80 },
      { name: 'Rust', level: 65 },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    icon: 'fas fa-layer-group',
    accent: 'text-cyan-400',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Node.js / Express', level: 92 },
      { name: 'Django / FastAPI', level: 85 },
      { name: 'Tailwind CSS', level: 98 },
    ],
  },
];
