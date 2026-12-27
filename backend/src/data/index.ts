import type { PortfolioData } from '../types.js';
import { profile } from './profile.js';
import { skills, skillGroups } from './skills.js';
import { projects } from './projects.js';
import { experience } from './experience.js';
import { education } from './education.js';
import { certifications } from './certifications.js';
import { blog } from './blog.js';
import { repos, github } from './github.js';

export const portfolio: PortfolioData = {
  profile,
  skills,
  skillGroups,
  projects,
  experience,
  education,
  certifications,
  blog,
  repos,
  github,
};

export {
  profile,
  skills,
  skillGroups,
  projects,
  experience,
  education,
  certifications,
  blog,
  repos,
  github,
};
