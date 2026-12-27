'use client';

import { useRef, useState } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { assetUrl } from '@/lib/assets';
import { HeroTechField } from './HeroTechField';
import { RichTextEditor } from './RichTextEditor';
import { cn } from '@/lib/utils';
import { errorMessage, type DraftState, type FieldConfig } from './admin-form';

const inputBase =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60';

interface FieldControlProps {
  field: FieldConfig;
  value: unknown;
  jsonValue: string;
  error?: string;
  disabled?: boolean;
  fallbackText?: string;
  onUpload?: (file: File) => Promise<string>;
  onChange: (value: unknown) => void;
  onJsonChange: (value: string) => void;
}

export function FieldControl({
  field,
  value,
  jsonValue,
  error,
  disabled,
  fallbackText,
  onUpload,
  onChange,
  onJsonChange,
}: FieldControlProps) {
  const id = `field-${field.key}`;
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const label = (
    <label
      htmlFor={id}
      className="mb-1.5 flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-gray-400"
    >
      {field.label}
      {field.required ? <span className="text-brand-400">*</span> : null}
    </label>
  );

  if (field.type === 'avatar') {
    const image = String(value ?? '');
    const busy = uploading || disabled;

    async function handleFile(file: File | undefined) {
      if (!file || !onUpload) return;
      if (!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type)) {
        setUploadError('Use a PNG, JPEG, WebP or GIF image.');
        return;
      }
      if (file.size > 4 * 1024 * 1024) {
        setUploadError('Image must be 4 MB or smaller.');
        return;
      }

      setUploading(true);
      setUploadError('');
      try {
        const url = await onUpload(file);
        onChange(url);
      } catch (err) {
        setUploadError(errorMessage(err));
      } finally {
        setUploading(false);
      }
    }

    return (
      <div>
        {label}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              void handleFile(event.dataTransfer.files[0]);
            }}
            disabled={busy}
            className="group relative h-24 w-24 overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-brand-500/50 disabled:opacity-70"
            aria-label="Upload profile photo"
          >
            <Avatar name={fallbackText ?? ''} src={assetUrl(image)} className="h-full w-full text-2xl" />
            <span
              className={cn(
                'absolute inset-0 flex items-center justify-center bg-slate-950/60 text-xs font-medium text-white transition',
                uploading ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
              )}
            >
              {uploading ? (
                <i className="fas fa-spinner fa-spin" />
              ) : (
                <>
                  <i className="fas fa-camera mr-1" /> Change
                </>
              )}
            </span>
          </button>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium transition hover:bg-white/10 disabled:opacity-60"
              >
                <i className="fas fa-upload" /> {image ? 'Replace photo' : 'Upload photo'}
              </button>
              {image ? (
                <button
                  type="button"
                  onClick={() => {
                    onChange('');
                    setUploadError('');
                  }}
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20 disabled:opacity-60"
                >
                  <i className="fas fa-trash" /> Remove
                </button>
              ) : null}
            </div>
            <p className="break-words text-xs text-gray-500">
              PNG, JPEG, WebP or GIF · up to 4 MB. Drag a file onto the preview.
            </p>
            {uploadError ? <p className="break-words text-xs text-red-400">{uploadError}</p> : null}
            {error ? <p className="break-words text-xs text-red-400">{error}</p> : null}
          </div>
        </div>

        <input
          ref={fileInput}
          id={id}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={(event) => {
            void handleFile(event.target.files?.[0]);
            event.target.value = '';
          }}
        />

        {field.help ? <p className="mt-2 text-xs text-gray-500">{field.help}</p> : null}
      </div>
    );
  }

  if (field.type === 'image') {
    const image = String(value ?? '');
    const busy = uploading || disabled;

    async function handleFile(file: File | undefined) {
      if (!file || !onUpload) return;
      if (!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type)) {
        setUploadError('Use a PNG, JPEG, WebP or GIF image.');
        return;
      }
      if (file.size > 4 * 1024 * 1024) {
        setUploadError('Image must be 4 MB or smaller.');
        return;
      }

      setUploading(true);
      setUploadError('');
      try {
        const url = await onUpload(file);
        onChange(url);
      } catch (err) {
        setUploadError(errorMessage(err));
      } finally {
        setUploading(false);
      }
    }

    return (
      <div>
        {label}
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              void handleFile(event.dataTransfer.files[0]);
            }}
            disabled={busy}
            className="group relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-brand-500/50 disabled:opacity-70"
            aria-label="Upload cover image"
          >
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={assetUrl(image)} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="flex h-full flex-col items-center justify-center gap-2 text-xs text-gray-500">
                <i className="fas fa-image text-2xl" />
                Upload a cover image
              </span>
            )}
            <span
              className={cn(
                'absolute inset-0 flex items-center justify-center bg-slate-950/60 text-xs font-medium text-white transition',
                uploading ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
              )}
            >
              {uploading ? (
                <i className="fas fa-spinner fa-spin" />
              ) : (
                <>
                  <i className="fas fa-camera mr-1" /> Change
                </>
              )}
            </span>
          </button>

          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium transition hover:bg-white/10 disabled:opacity-60"
              >
                <i className="fas fa-upload" /> {image ? 'Replace image' : 'Upload image'}
              </button>
              {image ? (
                <button
                  type="button"
                  onClick={() => {
                    onChange('');
                    setUploadError('');
                  }}
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20 disabled:opacity-60"
                >
                  <i className="fas fa-trash" /> Remove
                </button>
              ) : null}
            </div>
            <p className="break-words text-xs text-gray-500">
              PNG, JPEG, WebP or GIF · up to 4 MB. Recommended 1200×675 (16:9).
            </p>
            {uploadError ? <p className="break-words text-xs text-red-400">{uploadError}</p> : null}
            {error ? <p className="break-words text-xs text-red-400">{error}</p> : null}
          </div>
        </div>

        <input
          ref={fileInput}
          id={id}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={(event) => {
            void handleFile(event.target.files?.[0]);
            event.target.value = '';
          }}
        />

        {field.help ? <p className="mt-2 text-xs text-gray-500">{field.help}</p> : null}
      </div>
    );
  }

  if (field.type === 'richText') {
    return (
      <RichTextEditor
        label={field.label}
        value={value}
        error={error}
        help={field.help}
        required={field.required}
        disabled={disabled}
        onUpload={onUpload}
        onChange={onChange}
      />
    );
  }

  if (field.type === 'techList') {
    return (
      <HeroTechField
        id={id}
        label={label}
        value={value}
        disabled={disabled}
        error={error}
        help={field.help}
        onChange={onChange}
      />
    );
  }

  if (field.type === 'checkbox') {
    return (
      <div>
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-gray-400">
          {field.label}
        </span>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm">
          <input
            id={id}
            type="checkbox"
            checked={Boolean(value)}
            disabled={disabled}
            onChange={(event) => onChange(event.target.checked)}
            className="h-4 w-4 accent-brand-500"
          />
          <span className="min-w-0 break-words">{field.help ?? (Boolean(value) ? 'Enabled' : 'Disabled')}</span>
        </label>
        {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
      </div>
    );
  }

  return (
    <div>
      {label}

      {field.type === 'textarea' || field.type === 'stringList' ? (
        <textarea
          id={id}
          className={cn(inputBase, 'min-h-[110px] resize-y')}
          value={String(value ?? '')}
          disabled={disabled}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : field.type === 'json' ? (
        <textarea
          id={id}
          className={cn(inputBase, 'min-h-[150px] resize-y font-mono text-xs leading-relaxed')}
          value={jsonValue}
          disabled={disabled}
          placeholder="null"
          spellCheck={false}
          onChange={(event) => onJsonChange(event.target.value)}
        />
      ) : field.type === 'select' ? (
        <select
          id={id}
          className={inputBase}
          value={String(value ?? '')}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        >
          {(field.options ?? []).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : field.type === 'number' ? (
        <input
          id={id}
          type="number"
          className={inputBase}
          value={value === '' || value == null ? '' : String(value)}
          disabled={disabled}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          type="text"
          className={inputBase}
          value={String(value ?? '')}
          disabled={disabled}
          placeholder={field.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {field.type === 'tags' ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {String(value ?? '')
            .split(',')
            .map((entry) => entry.trim())
            .filter(Boolean)
            .map((entry) => (
              <span
                key={entry}
                className="max-w-full break-words rounded-full bg-brand-500/15 px-2 py-0.5 text-[11px] text-brand-300"
              >
                #{entry}
              </span>
            ))}
        </div>
      ) : null}

      {field.help ? (
        <p className="mt-1 break-words text-xs text-gray-500">{field.help}</p>
      ) : null}
      {error ? <p className="mt-1 break-words text-xs text-red-400">{error}</p> : null}
    </div>
  );
}

interface FieldGridProps {
  fields: FieldConfig[];
  draft: DraftState;
  errors: Record<string, string>;
  disabledKeys?: string[];
  onUpload?: (file: File) => Promise<string>;
  onChange: (key: string, value: unknown) => void;
  onJsonChange: (key: string, value: string) => void;
}

export function FieldGrid({
  fields,
  draft,
  errors,
  disabledKeys = [],
  onUpload,
  onChange,
  onJsonChange,
}: FieldGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields
        .filter((field) => !field.hidden)
        .map((field) => (
          <div key={field.key} className={field.span === 2 ? 'sm:col-span-2' : undefined}>
            <FieldControl
              field={field}
              value={draft.values[field.key]}
              jsonValue={draft.json[field.key] ?? ''}
              error={errors[field.key]}
              disabled={disabledKeys.includes(field.key)}
              fallbackText={
                field.fallbackKey ? String(draft.values[field.fallbackKey] ?? '') : field.label
              }
              onUpload={onUpload}
              onChange={(value) => onChange(field.key, value)}
              onJsonChange={(value) => onJsonChange(field.key, value)}
            />
          </div>
        ))}
    </div>
  );
}
