import { randomUUID } from 'node:crypto';
import { mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { env } from '../config.js';
import { databaseFile } from '../db/connection.js';
import { deleteMongoImage, saveMongoImage } from '../db/mongo.js';

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const uploadDir = path.join(path.dirname(databaseFile), 'uploads');

mkdirSync(uploadDir, { recursive: true });

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

interface SniffedImage {
  mime: string;
  extension: string;
}

function sniffImage(buffer: Buffer): SniffedImage | null {
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(PNG_MAGIC)) {
    return { mime: 'image/png', extension: 'png' };
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mime: 'image/jpeg', extension: 'jpg' };
  }
  if (buffer.length >= 6 && buffer.subarray(0, 6).toString('ascii').startsWith('GIF8')) {
    return { mime: 'image/gif', extension: 'gif' };
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { mime: 'image/webp', extension: 'webp' };
  }
  return null;
}

export async function saveImage(
  buffer: Buffer,
  declaredMime: string,
): Promise<string | null> {
  const sniffed = sniffImage(buffer);
  if (!sniffed) return null;

  const declared = declaredMime.toLowerCase();
  if (declared && declared !== 'application/octet-stream' && declared !== sniffed.mime) {
    return null;
  }

  const filename = `${Date.now().toString(36)}-${randomUUID().slice(0, 8)}.${sniffed.extension}`;
  if (env.mongoUri) {
    await saveMongoImage(filename, sniffed.mime, buffer);
  } else {
    writeFileSync(path.join(uploadDir, filename), buffer);
  }
  return `/uploads/${filename}`;
}

export async function removeUpload(url: string | null | undefined): Promise<void> {
  if (!url || !url.startsWith('/uploads/')) return;
  const filename = path.basename(url.split('?')[0] ?? '');
  if (!/^[A-Za-z0-9._-]+$/.test(filename)) return;

  if (env.mongoUri) {
    await deleteMongoImage(filename);
    return;
  }

  try {
    unlinkSync(path.join(uploadDir, filename));
  } catch {
    // The file may already have been removed; that is fine.
  }
}
