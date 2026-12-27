import { config as loadEnv } from 'dotenv';

loadEnv();

const parseOrigins = (raw: string | undefined): string[] =>
  (raw ?? 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const nodeEnv = process.env.NODE_ENV ?? 'development';

const parseBoolean = (raw: string | undefined, fallback: boolean): boolean => {
  if (raw === undefined) return fallback;
  return raw.toLowerCase() === 'true';
};

export const env = {
  nodeEnv,
  isProduction: nodeEnv === 'production',
  port: Number(process.env.PORT ?? 4000),
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  dbPath: process.env.DB_PATH ?? (process.env.VERCEL ? '/tmp/portfolio.db' : undefined),
  database: {
    url: process.env.TURSO_DATABASE_URL?.trim() ?? '',
    authToken: process.env.TURSO_AUTH_TOKEN?.trim() ?? '',
  },
  mongoUri: process.env.MONGODB_URI?.trim() ?? '',
  mongoDbName: process.env.MONGODB_DB?.trim() || 'portfolio',
  session: {
    cookieName: process.env.SESSION_COOKIE ?? 'portfolio_sid',
    ttlMs: Number(process.env.SESSION_TTL_MS ?? 7 * 24 * 60 * 60 * 1000),
    secure: parseBoolean(process.env.COOKIE_SECURE, nodeEnv === 'production'),
  },
  admin: {
    email: process.env.ADMIN_EMAIL ?? 'admin@portfolio.dev',
    password: process.env.ADMIN_PASSWORD ?? 'admin12345',
    name: process.env.ADMIN_NAME ?? 'Portfolio Admin',
  },
};
