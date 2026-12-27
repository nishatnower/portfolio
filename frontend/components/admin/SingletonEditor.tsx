'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ApiError, adminApi } from '@/lib/admin-api';
import { useToast } from '@/components/ui/Toast';
import { draftToItem, errorMessage, itemToDraft, type DraftState, type FieldConfig } from './admin-form';
import { FieldGrid } from './FieldControl';

interface SingletonEditorProps {
  title: string;
  description?: string;
  resource: string;
  fields: FieldConfig[];
  renderPreview?: (values: Record<string, unknown>) => ReactNode;
}

export function SingletonEditor({
  title,
  description,
  resource,
  fields,
  renderPreview,
}: SingletonEditorProps) {
  const toast = useToast();
  const [draft, setDraft] = useState<DraftState>({ values: {}, json: {} });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  const fieldsRef = useRef(fields);
  fieldsRef.current = fields;

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await adminApi.getSingleton<Record<string, unknown>>(resource);
      setDraft(itemToDraft(data, fieldsRef.current));
    } catch (error) {
      setLoadError(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [resource]);

  useEffect(() => {
    void load();
  }, [load]);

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
      toast.success('Image uploaded', 'Save changes to publish it on the site.');
      return url;
    } catch (error) {
      toast.error('Upload failed', errorMessage(error));
      throw error;
    }
  }

  async function save() {
    const result = draftToItem(draft, fieldsRef.current);
    if (Object.keys(result.errors).length > 0) {
      setErrors(result.errors);
      toast.error('Check the highlighted fields', 'Some required values are missing or invalid.');
      return;
    }

    setSaving(true);
    setErrors({});

    try {
      await adminApi.updateSingleton(resource, result.data);
      toast.success('Changes saved', `${title} is live on the public site.`);
      await load();
    } catch (error) {
      if (error instanceof ApiError && error.issues && error.issues.length > 0) {
        setErrors(Object.fromEntries(error.issues.map((issue) => [issue.field, issue.message])));
        toast.error('Validation failed', error.issues[0]?.message ?? 'Please review the form.');
      } else {
        setErrors({ _form: errorMessage(error) });
        toast.error('Could not save', errorMessage(error));
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="mb-5 sm:mb-6">
        <h1 className="text-xl font-bold sm:text-2xl md:text-3xl">{title}</h1>
        {description ? (
          <p className="mt-1 break-words text-sm text-gray-400">{description}</p>
        ) : null}
      </div>

      {loadError ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <span className="min-w-0 break-all">{loadError}</span>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-lg border border-red-400/30 px-3 py-1 text-xs font-medium transition hover:bg-red-500/10"
          >
            <i className="fas fa-rotate mr-1" /> Retry
          </button>
        </div>
      ) : null}

      <div className="glass rounded-2xl p-4 sm:p-6">
        {loading ? (
          <div className="py-12 text-center text-gray-400">
            <i className="fas fa-spinner fa-spin mr-2" /> Loading...
          </div>
        ) : (
          <>
            {errors._form ? (
              <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {errors._form}
              </div>
            ) : null}

            <FieldGrid
              fields={fields}
              draft={draft}
              errors={errors}
              onUpload={uploadImage}
              onChange={changeValue}
              onJsonChange={changeJson}
            />

            {renderPreview ? <div className="mt-6">{renderPreview(draft.values)}</div> : null}

            <div className="mt-6 flex items-center justify-end">
              <button
                type="button"
                onClick={() => void save()}
                disabled={saving}
                className="btn-shine glow-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-70 sm:w-auto sm:px-6"
              >
                {saving ? (
                  <i className="fas fa-spinner fa-spin" />
                ) : (
                  <i className="fas fa-floppy-disk" />
                )}
                {saving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
