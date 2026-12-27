import type { NextFunction, Request, Response } from 'express';

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export function notFound(req: Request, res: Response): void {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  const isBodyError =
    typeof error === 'object' &&
    error !== null &&
    ('type' in error || 'status' in error);

  if (isBodyError) {
    const bodyError = error as { type?: unknown; status?: unknown };
    if (bodyError.type === 'entity.too.large' || bodyError.status === 413) {
      res.status(413).json({ error: 'Upload is too large. Maximum size is 4 MB.' });
      return;
    }
    if (bodyError.status === 400 || bodyError.type === 'entity.parse.failed') {
      res.status(400).json({ error: 'The request body could not be parsed.' });
      return;
    }
  }

  const statusCode = error instanceof HttpError ? error.statusCode : 500;
  const message =
    error instanceof HttpError
      ? error.message
      : 'An unexpected error occurred. Please try again later.';

  if (statusCode >= 500) {
    console.error('[error]', error);
  }

  res.status(statusCode).json({ error: message });
}
