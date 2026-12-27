import { Router } from 'express';
import {
  getBlog,
  getBlogPost,
  getCertifications,
  getEducation,
  getExperience,
  getPortfolio,
  getProfile,
  getProject,
  getProjects,
  getRepos,
  getSkills,
} from '../controllers/content.controller.js';

export const contentRouter = Router();

contentRouter.get('/portfolio', getPortfolio);
contentRouter.get('/profile', getProfile);
contentRouter.get('/skills', getSkills);
contentRouter.get('/projects', getProjects);
contentRouter.get('/projects/:id', getProject);
contentRouter.get('/experience', getExperience);
contentRouter.get('/education', getEducation);
contentRouter.get('/certifications', getCertifications);
contentRouter.get('/blog', getBlog);
contentRouter.get('/blog/:id', getBlogPost);
contentRouter.get('/repos', getRepos);
