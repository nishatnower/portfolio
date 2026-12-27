import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { createClient, type InValue } from '@libsql/client/http';
import { env } from '../config.js';

export interface DbStatement {
  sql: string;
  args?: unknown[];
}

export interface Database {
  readonly remote: boolean;
  exec(sql: string): Promise<void>;
  get<T = Record<string, unknown>>(sql: string, args?: unknown[]): Promise<T | undefined>;
  all<T = Record<string, unknown>>(sql: string, args?: unknown[]): Promise<T[]>;
  run(sql: string, args?: unknown[]): Promise<{ changes: number }>;
  batch(statements: DbStatement[]): Promise<void>;
}

const moduleDir = dirname(fileURLToPath(import.meta.url));
const defaultDbPath = resolve(moduleDir, '../../data/portfolio.db');
const resolvedDbPath = env.dbPath && env.dbPath.trim().length > 0 ? env.dbPath : defaultDbPath;

export const databaseFile = resolvedDbPath;

function createLocalDatabase(file: string): Database {
  mkdirSync(dirname(file), { recursive: true });

  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  return {
    remote: false,

    async exec(sql) {
      db.exec(sql);
    },

    async get<T>(sql: string, args: unknown[] = []) {
      return db.prepare(sql).get(...args) as T | undefined;
    },

    async all<T>(sql: string, args: unknown[] = []) {
      return db.prepare(sql).all(...args) as T[];
    },

    async run(sql, args = []) {
      const result = db.prepare(sql).run(...args);
      return { changes: Number(result.changes) };
    },

    async batch(statements) {
      db.exec('BEGIN');
      try {
        for (const statement of statements) {
          db.prepare(statement.sql).run(...(statement.args ?? []));
        }
        db.exec('COMMIT');
      } catch (error) {
        try {
          db.exec('ROLLBACK');
        } catch {
          // Ignore rollback failures; surface the original error.
        }
        throw error;
      }
    },
  };
}

function createRemoteDatabase(url: string, authToken: string): Database {
  const client = createClient({ url, authToken: authToken || undefined });

  const args = (values: unknown[] = []): InValue[] =>
    values.map((value) => (value === undefined ? null : value)) as InValue[];

  return {
    remote: true,

    async exec(sql) {
      await client.executeMultiple(sql);
    },

    async get<T>(sql: string, values: unknown[] = []) {
      const result = await client.execute({ sql, args: args(values) });
      return result.rows[0] as unknown as T | undefined;
    },

    async all<T>(sql: string, values: unknown[] = []) {
      const result = await client.execute({ sql, args: args(values) });
      return result.rows as unknown as T[];
    },

    async run(sql, values = []) {
      const result = await client.execute({ sql, args: args(values) });
      return { changes: result.rowsAffected };
    },

    async batch(statements) {
      if (statements.length === 0) return;
      await client.batch(
        statements.map((statement) => ({
          sql: statement.sql,
          args: args(statement.args),
        })),
        'write',
      );
    },
  };
}

export const db: Database = env.database.url
  ? createRemoteDatabase(env.database.url, env.database.authToken)
  : createLocalDatabase(resolvedDbPath);
