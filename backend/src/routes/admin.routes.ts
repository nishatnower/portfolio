import express, { Router } from 'express';
import {
  adminMessages,
  adminStats,
  changePassword,
  getAdminGithub,
  getAdminProfile,
  login,
  logout,
  makeCollectionHandlers,
  markMessageRead,
  me,
  removeMessage,
  saveGithub,
  saveProfile,
  updateAccount,
  uploadImage,
  collectionSchemas,
} from '../controllers/admin.controller.js';
import type { CollectionName } from '../db/repositories.js';
import { requireAdmin } from '../middleware/auth.js';

export const adminRouter = Router();

adminRouter.post('/admin/login', login);
adminRouter.post('/admin/logout', logout);
adminRouter.get('/admin/me', requireAdmin, me);

adminRouter.use('/admin', requireAdmin);

adminRouter.post(
  '/admin/uploads',
  express.raw({
    type: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'application/octet-stream'],
    limit: '4mb',
  }),
  uploadImage,
);

adminRouter.get('/admin/stats', adminStats);

adminRouter.put('/admin/account', updateAccount);
adminRouter.put('/admin/account/password', changePassword);

adminRouter.get('/admin/profile', getAdminProfile);
adminRouter.put('/admin/profile', saveProfile);

adminRouter.get('/admin/github', getAdminGithub);
adminRouter.put('/admin/github', saveGithub);

const collections: CollectionName[] = [
  'projects',
  'skills',
  'skill-groups',
  'experience',
  'education',
  'certifications',
  'blog',
  'repos',
];

for (const name of collections) {
  const handlers = makeCollectionHandlers(name, collectionSchemas[name]);
  const base = `/admin/${name}`;
  adminRouter.get(base, handlers.list);
  adminRouter.post(base, handlers.create);
  adminRouter.put(`${base}/:id`, handlers.update);
  adminRouter.delete(`${base}/:id`, handlers.remove);
}

adminRouter.get('/admin/messages', adminMessages);
adminRouter.patch('/admin/messages/:id/read', markMessageRead);
adminRouter.delete('/admin/messages/:id', removeMessage);
