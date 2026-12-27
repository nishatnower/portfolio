'use client';

import { useState, type FormEvent } from 'react';
import { apiPath } from '@/lib/api-base';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'loading' | 'success' | 'error';

const INITIAL = { name: '', email: '', subject: '', message: '' };

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition placeholder:text-gray-500 focus:border-brand-500 focus:outline-none';

export function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');

  const update = (field: keyof typeof INITIAL) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch(apiPath('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await res.json().catch(() => null)) as
        | { message?: string; error?: string; issues?: { message: string }[] }
        | null;

      if (!res.ok) {
        const detail = payload?.issues?.[0]?.message ?? payload?.error ?? 'Something went wrong.';
        throw new Error(detail);
      }

      setStatus('success');
      setFeedback(payload?.message ?? "Message sent successfully! I'll get back to you soon.");
      setForm(INITIAL);
    } catch (error) {
      setStatus('error');
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Unable to send message. Please try again later.',
      );
    }
  }

  const loading = status === 'loading';

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl glass p-4 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={update('name')}
            placeholder="John Doe"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={update('email')}
            placeholder="john@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          value={form.subject}
          onChange={update('subject')}
          placeholder="Project Inquiry"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={update('message')}
          placeholder="Tell me about your project..."
          className={cn(inputClass, 'resize-none')}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-shine glow-btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 py-3.5 font-medium text-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        <span>{loading ? 'Sending...' : 'Send Message'}</span>
        {loading ? (
          <i className="fas fa-spinner fa-spin" />
        ) : (
          <i className="fas fa-paper-plane" />
        )}
      </button>

      {status !== 'idle' && status !== 'loading' && feedback ? (
        <div
          role="status"
          className={cn(
            'rounded-xl border p-3 text-center text-sm',
            status === 'success'
              ? 'border-green-500/30 bg-green-500/10 text-green-400'
              : 'border-red-500/30 bg-red-500/10 text-red-400',
          )}
        >
          <i
            className={cn(
              'mr-2',
              status === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle',
            )}
          />
          {feedback}
        </div>
      ) : null}
    </form>
  );
}
