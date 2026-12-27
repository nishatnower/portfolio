'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ApiError, adminApi } from '@/lib/admin-api';
import { useToast } from '@/components/ui/Toast';
import { draftToItem, errorMessage, itemToDraft, type DraftState, type FieldConfig } from './admin-form';
import { FieldGrid } from './FieldControl';
import { ConfirmDialog } from './ConfirmDialog';

export interface ColumnConfig {
  key: string;
  label: string;
  render?: (item: Record<string, unknown>) => ReactNode;
}

interface ResourceManagerProps {
  title: string;
  description?: string;
  resource: string;
  idKey: string;
  fields: FieldConfig[];
  columns: ColumnConfig[];
  emptyItem: Record<string, unknown>;
  searchKeys?: string[];
  itemLabel?: string;
}

type Mode = 'create' | 'edit' | null;

function display(value: unknown): ReactNode {
  if (Array.isArray(value)) {
    if (value.length === 0) return '—';
    const short = value.slice(0, 3).join(', ');
    return value.length > 3 ? `${short} +${value.length - 3}` : short;
  }
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (value == null || value === '') return '—';
  return String(value);
}

export function ResourceManager({
  title,
  description,
  resource,
  idKey,
  fields,
  columns,
  emptyItem,
  searchKeys,
  itemLabel = 'record',
}: ResourceManagerProps) {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<Mode>(null);
  const [originalId, setOriginalId] = useState<string | null>(null);
  const [draft, setDraft] = useState<DraftState>({ values: {}, json: {} });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const [pendingDelete, setPendingDelete] = useState<Record<string, unknown> | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await adminApi.list<Record<string, unknown>>(resource);
      setItems(data);
    } catch (error) {
      setLoadError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [resource]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    const keys = searchKeys && searchKeys.length > 0 ? searchKeys : [idKey];
    return items.filter((item) =>
      keys.some((key) => String(item[key] ?? '').toLowerCase().includes(term)),
    );
  }, [items, query, searchKeys, idKey]);

  function startCreate() {
    setMode('create');
    setOriginalId(null);
    setErrors({});
    setDraft(itemToDraft(emptyItem, fields));
  }

  function startEdit(item: Record<string, unknown>) {
    setMode('edit');
    setOriginalId(String(item[idKey] ?? ''));
    setErrors({});
    setDraft(itemToDraft(item, fields));
  }

  function close() {
    setMode(null);
    setOriginalId(null);
    setErrors({});
  }

  function clearFieldError(key: string) {
    setErrors((prev) => {
      if (!prev[key] && !prev._form) return prev;
      const next = { ...prev };
      delete next[key];
      delete next._form;
      return next;
    });
  }

  function changeValue(key: string, value: unknown) {
    clearFieldError(key);
    setDraft((prev) => ({ ...prev, values: { ...prev.values, [key]: value } }));
  }

  function changeJson(key: string, value: string) {
    clearFieldError(key);
    setDraft((prev) => ({ ...prev, json: { ...prev.json, [key]: value } }));
  }

  async function uploadImage(file: File): Promise<string> {
    try {
      const url = await adminApi.uploadImage(file);
      toast.success('Image uploaded', 'Save the record to publish it.');
      return url;
    } catch (error) {
      toast.error('Upload failed', errorMessage(error));
      throw error;
    }
  }

  async function save() {
    const result = draftToItem(draft, fields);
    if (Object.keys(result.errors).length > 0) {
      setErrors(result.errors);
      toast.error('Check the highlighted fields', 'Some required values are missing or invalid.');
      return;
    }

    setSaving(true);
    setErrors({});

    try {
      if (mode === 'create') {
        await adminApi.create(resource, result.data);
        toast.success(`${itemLabel} created`, 'The public site has been updated.');
      } else if (mode === 'edit' && originalId) {
        await adminApi.update(resource, originalId, result.data);
        toast.success(`${itemLabel} updated`, 'The public site has been updated.');
      }
      close();
      await load();
    } catch (error) {
      if (error instanceof ApiError && error.issues && error.issues.length > 0) {
        setErrors(Object.fromEntries(error.issues.map((issue) => [issue.field, issue.message])));
        toast.error('Validation failed', error.issues[0]?.message ?? 'Please review the form.');
      } else {
        setErrors({ _form: errorMessage(error) });
        toast.error(`Could not save ${itemLabel}`, errorMessage(error));
      }
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;

    const id = String(pendingDelete[idKey] ?? '');
    setDeleting(true);

    try {
      await adminApi.remove(resource, id);
      toast.success(`${itemLabel} deleted`, 'The public site has been updated.');
      setPendingDelete(null);
      await load();
    } catch (error) {
      setPendingDelete(null);
      setLoadError(errorMessage(error));
      toast.error(`Could not delete ${itemLabel}`, errorMessage(error));
    } finally {
      setDeleting(false);
    }
  }

  const pendingTitle = pendingDelete
    ? String(pendingDelete.title ?? pendingDelete[idKey] ?? '')
    : '';

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">{title}</h1>
          {description ? (
            <p className="mt-1 break-words text-sm text-gray-400">{description}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={startCreate}
          className="btn-shine glow-btn inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-4 py-2.5 text-xs font-medium text-white sm:px-5 sm:text-sm"
        >
          <i className="fas fa-plus" /> New {itemLabel}
        </button>
      </div>

      <div className="glass overflow-hidden rounded-2xl">
        <div className="flex flex-col gap-3 border-b border-white/10 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm outline-none transition placeholder:text-gray-500 focus:border-brand-500 sm:max-w-xs"
          />
          <span className="flex-shrink-0 text-xs text-gray-400">
            {filtered.length} of {items.length} {items.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {loadError ? (
          <div className="border-b border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {loadError}
          </div>
        ) : null}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} className="px-4 py-3 font-medium">
                    {column.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {loading ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-10 text-center text-gray-400">
                    <i className="fas fa-spinner fa-spin mr-2" /> Loading...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-10 text-center text-gray-400">
                    No entries yet. Click “New {itemLabel}” to add one.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const id = String(item[idKey] ?? '');
                  return (
                    <tr key={id} className="transition hover:bg-white/5">
                      {columns.map((column) => (
                        <td key={column.key} className="px-4 py-3 align-top">
                          {column.render ? column.render(item) : display(item[column.key])}
                        </td>
                      ))}
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          className="mr-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-400 transition hover:bg-brand-500/10"
                        >
                          <i className="fas fa-pen mr-1" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDelete(item)}
                          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/10"
                        >
                          <i className="fas fa-trash mr-1" /> Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {mode ? (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="glass my-4 w-full max-w-4xl rounded-2xl p-4 shadow-2xl sm:my-6 sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                <h2 className="break-words text-base font-bold sm:text-lg">
                  {mode === 'create' ? `New ${itemLabel}` : `Edit ${itemLabel}`}
                </h2>
                <p className="mt-0.5 text-xs text-gray-400">
                  Changes are written to the SQLite database immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white sm:h-10 sm:w-10"
                aria-label="Close"
              >
                <i className="fas fa-xmark" />
              </button>
            </div>

            {errors._form ? (
              <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {errors._form}
              </div>
            ) : null}

            <FieldGrid
              fields={fields}
              draft={draft}
              errors={errors}
              disabledKeys={mode === 'edit' ? [idKey] : []}
              onUpload={uploadImage}
              onChange={changeValue}
              onJsonChange={changeJson}
            />

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2 sm:gap-3">
              <button
                type="button"
                onClick={close}
                disabled={saving}
                className="rounded-xl glass px-4 py-2.5 text-sm font-medium transition hover:bg-white/10 disabled:opacity-60 sm:px-5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void save()}
                disabled={saving}
                className="btn-shine glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-70 sm:px-5"
              >
                {saving ? (
                  <i className="fas fa-spinner fa-spin" />
                ) : (
                  <i className="fas fa-floppy-disk" />
                )}
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title={`Delete ${itemLabel}?`}
        description={`This will permanently delete “${pendingTitle}”. This action cannot be undone.`}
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
