import { randomUUID } from 'node:crypto';
import { env } from '../config.js';
import { db } from '../db/connection.js';
import * as mongo from '../db/mongo.js';
import type { ContactMessage } from '../types.js';

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function mapMessage(row: Record<string, unknown>): ContactMessage {
  return {
    id: String(row.id ?? ''),
    name: String(row.name ?? ''),
    email: String(row.email ?? ''),
    subject: String(row.subject ?? ''),
    message: String(row.message ?? ''),
    createdAt: String(row.created_at ?? ''),
  };
}

export async function saveContactMessage(input: ContactInput): Promise<ContactMessage> {
  if (env.mongoUri) return mongo.saveMongoContactMessage(input);

  const message: ContactMessage = {
    id: randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };

  await db.run(
    `INSERT INTO contact_messages (id, name, email, subject, message, created_at, is_read)
     VALUES (?, ?, ?, ?, ?, ?, 0)`,
    [
      message.id,
      message.name,
      message.email,
      message.subject,
      message.message,
      message.createdAt,
    ],
  );

  return message;
}

export async function countMessages(): Promise<number> {
  if (env.mongoUri) return mongo.countMongoMessages();

  const row = await db.get('SELECT COUNT(*) AS count FROM contact_messages');
  return Number(row?.count ?? 0);
}

export async function countUnreadMessages(): Promise<number> {
  if (env.mongoUri) return mongo.countMongoUnreadMessages();

  const row = await db.get('SELECT COUNT(*) AS count FROM contact_messages WHERE is_read = 0');
  return Number(row?.count ?? 0);
}

export interface AdminMessage extends ContactMessage {
  read: boolean;
}

export async function listMessages(limit?: number): Promise<AdminMessage[]> {
  if (env.mongoUri) return mongo.listMongoMessages(limit);

  const base = `SELECT * FROM contact_messages ORDER BY created_at DESC`;
  const rows =
    typeof limit === 'number' && limit > 0
      ? await db.all(`${base} LIMIT ?`, [limit])
      : await db.all(base);

  return rows.map((row) => ({
    ...mapMessage(row),
    read: Number(row.is_read ?? 0) !== 0,
  }));
}

export async function setMessageRead(id: string, read: boolean): Promise<boolean> {
  if (env.mongoUri) return mongo.setMongoMessageRead(id, read);

  const result = await db.run('UPDATE contact_messages SET is_read = ? WHERE id = ?', [
    read ? 1 : 0,
    id,
  ]);
  return Number(result.changes) > 0;
}

export async function deleteMessage(id: string): Promise<boolean> {
  if (env.mongoUri) return mongo.deleteMongoMessage(id);

  const result = await db.run('DELETE FROM contact_messages WHERE id = ?', [id]);
  return Number(result.changes) > 0;
}

export interface DailyMessageCount {
  date: string;
  count: number;
}

export async function messageActivity(days = 7): Promise<DailyMessageCount[]> {
  if (env.mongoUri) return mongo.mongoMessageActivity(days);

  const total = Math.max(1, Math.min(31, Math.floor(days)));
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (total - 1));

  const rows = await db.all<{ day?: unknown; count?: unknown }>(
    `SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS count
     FROM contact_messages
     WHERE created_at >= ?
     GROUP BY day`,
    [start.toISOString()],
  );

  const counts = new Map(rows.map((row) => [String(row.day ?? ''), Number(row.count ?? 0)]));

  return Array.from({ length: total }, (_, index) => {
    const day = new Date(start);
    day.setUTCDate(start.getUTCDate() + index);
    const key = day.toISOString().slice(0, 10);
    return { date: key, count: counts.get(key) ?? 0 };
  });
}
