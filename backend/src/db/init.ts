import { env } from '../config.js';
import { initMongo } from './mongo.js';
import { createSchema } from './schema.js';
import { seedAdmin, seedCertifications, seedDatabase } from './seed.js';
import { db } from './connection.js';

let initPromise: Promise<void> | null = null;

export function initDatabase(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      if (env.mongoUri) {
        await initMongo();
        return;
      }

      await createSchema();
      await seedDatabase();
      await seedCertifications();
      await db.run(
        "UPDATE github SET section_eyebrow = '08. GITHUB' WHERE section_eyebrow = '07. GITHUB'",
      );
      await seedAdmin();
    })().catch((error) => {
      initPromise = null;
      throw error;
    });
  }

  return initPromise;
}
