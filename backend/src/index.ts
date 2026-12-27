import { createApp } from './create-app.js';
import { env } from './config.js';

const app = createApp();

const server = app.listen(env.port, () => {
  console.log(`API ready on http://localhost:${env.port} (${env.nodeEnv})`);
});

const shutdown = (signal: string) => {
  console.log(`\n${signal} received, shutting down...`);
  server.close(() => process.exit(0));
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
