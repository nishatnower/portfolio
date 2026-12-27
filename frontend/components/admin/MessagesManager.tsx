'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { adminApi, type AdminMessage } from '@/lib/admin-api';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import { errorMessage } from './admin-form';
import { ConfirmDialog } from './ConfirmDialog';

type Filter = 'all' | 'unread';

export function MessagesManager() {
  const toast = useToast();
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AdminMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setMessages(await adminApi.messages());
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const unread = useMemo(() => messages.filter((message) => !message.read).length, [messages]);

  const filtered = useMemo(
    () => (filter === 'all' ? messages : messages.filter((message) => !message.read)),
    [messages, filter],
  );

  async function toggleRead(message: AdminMessage) {
    try {
      await adminApi.messageRead(message.id, !message.read);
      setMessages((prev) =>
        prev.map((entry) => (entry.id === message.id ? { ...entry, read: !entry.read } : entry)),
      );
    } catch (err) {
      setError(errorMessage(err));
      toast.error('Could not update the message', errorMessage(err));
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    const message = pendingDelete;

    setDeleting(true);
    try {
      await adminApi.messageRemove(message.id);
      setMessages((prev) => prev.filter((entry) => entry.id !== message.id));
      toast.success('Message deleted', `The message from ${message.name} has been removed.`);
      setPendingDelete(null);
    } catch (err) {
      setPendingDelete(null);
      setError(errorMessage(err));
      toast.error('Could not delete the message', errorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">Messages</h1>
          <p className="mt-1 break-words text-sm text-gray-400">
            Contact form submissions stored in SQLite. {unread} unread.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl glass px-3.5 py-2 text-sm font-medium transition hover:bg-white/10 sm:px-4"
        >
          <i className="fas fa-rotate" /> Refresh
        </button>
      </div>

      {error ? (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      ) : null}

      <div className="mb-4 flex items-center gap-2">
        {(['all', 'unread'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            className={cn(
              'rounded-xl px-4 py-2 text-sm font-medium capitalize transition',
              filter === option
                ? 'bg-gradient-to-r from-brand-600 to-cyan-500 text-white'
                : 'glass text-gray-300 hover:bg-white/10',
            )}
          >
            {option}
            {option === 'unread' && unread > 0 ? ` (${unread})` : ''}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="glass rounded-2xl py-16 text-center text-gray-400">
          <i className="fas fa-spinner fa-spin mr-2" /> Loading messages...
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl py-16 text-center text-gray-400">
          <i className="fas fa-inbox mb-3 block text-3xl" />
          {filter === 'unread' ? 'No unread messages.' : 'No messages yet.'}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((message) => (
            <div
              key={message.id}
              className={cn(
                'glass rounded-2xl p-4 transition sm:p-5',
                !message.read && 'border-brand-500/40',
              )}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {!message.read ? (
                      <span className="h-2 w-2 flex-shrink-0 rounded-full bg-brand-400" />
                    ) : null}
                    <h3 className="break-words font-semibold">{message.subject}</h3>
                  </div>
                  <p className="mt-1 break-words text-sm text-gray-400">
                    {message.name} ·{' '}
                    <a
                      href={`mailto:${message.email}`}
                      className="break-all transition hover:text-brand-400"
                    >
                      {message.email}
                    </a>
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenId(openId === message.id ? null : message.id)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-400 transition hover:bg-brand-500/10"
                  >
                    <i className={cn('fas mr-1', openId === message.id ? 'fa-eye-slash' : 'fa-eye')} />
                    {openId === message.id ? 'Hide' : 'View'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleRead(message)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-cyan-400 transition hover:bg-cyan-500/10"
                  >
                    <i className="fas fa-envelope mr-1" />
                    {message.read ? 'Mark unread' : 'Mark read'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(message)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/10"
                  >
                    <i className="fas fa-trash mr-1" /> Delete
                  </button>
                </div>
              </div>

              {openId === message.id ? (
                <p className="mt-4 break-words whitespace-pre-wrap border-t border-white/10 pt-4 text-sm leading-relaxed text-gray-300">
                  {message.message}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete message?"
        description={`This will permanently delete the message${pendingDelete ? ` from “${pendingDelete.name}”` : ''}. This action cannot be undone.`}
        confirmLabel="Delete"
        busyLabel="Deleting..."
        busy={deleting}
        onConfirm={() => void confirmDelete()}
        onClose={() => {
          if (!deleting) setPendingDelete(null);
        }}
      />
    </div>
  );
}
