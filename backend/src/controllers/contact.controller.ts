import type { NextFunction, Request, Response } from 'express';
import { saveContactMessage } from '../lib/contactStore.js';
import { contactSchema } from '../validators/contact.schema.js';

export async function submitContact(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const parsed = contactSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(422).json({
        error: 'Validation failed',
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
      return;
    }

    const message = await saveContactMessage(parsed.data);

    res.status(201).json({
      data: { id: message.id, createdAt: message.createdAt },
      message: "Message sent successfully! I'll get back to you soon.",
    });
  } catch (error) {
    next(error);
  }
}
