import express from 'express';
import { createApp } from './create-app.js';

const app: express.Express = createApp();

app.set('trust proxy', 1);

export default app;
