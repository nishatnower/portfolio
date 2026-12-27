'use client';

import { useMemo, useRef, useState, type ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { assetUrl } from '@/lib/assets';
import { cn } from '@/lib/utils';
import { errorMessage } from './admin-form';

interface QuillEditorProps {
  theme?: string;
  value?: string;
  onChange?: (value: string) => void;
  modules?: Record<string, unknown>;
  readOnly?: boolean;
  placeholder?: string;
  className?: string;
}

const QuillEditor = dynamic(() => import('react-quill'), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[320px] items-center justify-center text-sm text-gray-500">
      <i className="fas fa-spinner fa-spin mr-2" /> Loading editor...
    </div>
  ),
}) as unknown as ComponentType<QuillEditorProps>;

interface QuillInstance {
  getSelection: (focus?: boolean) => { index: number; length: number } | null;
  getLength: () => number;
  insertEmbed: (index: number, type: string, value: string, source?: string) => void;
  setSelection: (index: number, length?: number, source?: string) => void;
  focus: () => void;
}

interface RichTextEditorProps {
  label: string;
  value: unknown;
  error?: string;
  help?: string;
  required?: boolean;
  disabled?: boolean;
  onUpload?: (file: File) => Promise<string>;
  onChange: (value: unknown) => void;
}

const TOOLBAR = [
  [{ header: [2, 3, 4, false] }],
  ['bold', 'italic', 'underline', 'strike'],
  [{ list: 'ordered' }, { list: 'bullet' }],
  ['blockquote', 'code-block'],
  ['link', 'image'],
  ['clean'],
];

function isImage(file: File): boolean {
  return /^image\/(png|jpe?g|webp|gif)$/i.test(file.type);
}

export function RichTextEditor({
  label,
  value,
  error,
  help,
  required,
  disabled,
  onUpload,
  onChange,
}: RichTextEditorProps) {
  const html = String(value ?? '');
  const fileInput = useRef<HTMLInputElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const editorRef = useRef<QuillInstance | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  function resolveEditor(): QuillInstance | null {
    if (editorRef.current) return editorRef.current;
    const container = wrapper.current?.querySelector<HTMLElement>('.ql-container');
    const instance = container
      ? (container as unknown as { __quill?: QuillInstance }).__quill
      : null;
    if (instance) editorRef.current = instance;
    return instance ?? null;
  }

  async function insertImage(file: File) {
    if (!onUpload) {
      setUploadError('Image uploads are unavailable.');
      return;
    }
    if (!isImage(file)) {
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
      const editor = resolveEditor();
      if (!editor) throw new Error('The editor is still loading. Please try again.');
      const selection = editor.getSelection(true);
      const index = selection ? selection.index : editor.getLength();
      editor.insertEmbed(index, 'image', assetUrl(url), 'user');
      editor.setSelection(index + 1, 0, 'silent');
      editor.focus();
    } catch (err) {
      setUploadError(errorMessage(err));
    } finally {
      setUploading(false);
    }
  }

  function handlePaste(event: React.ClipboardEvent<HTMLDivElement>) {
    const images = Array.from(event.clipboardData?.files ?? []).filter(isImage);
    const first = images[0];
    if (!first) return;
    event.preventDefault();
    void insertImage(first);
  }

  const modules = useMemo(
    () => ({
      toolbar: {
        container: TOOLBAR,
        handlers: {
          image(this: { quill: QuillInstance }) {
            editorRef.current = this.quill;
            fileInput.current?.click();
          },
        },
      },
    }),
    [],
  );

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {label}
            {required ? <span className="ml-1 text-brand-400">*</span> : null}
          </span>
          {help ? <p className="mt-1 text-xs text-gray-500">{help}</p> : null}
        </div>
        <span className="text-xs text-gray-500">
          {uploading ? (
            <span className="inline-flex items-center gap-1 text-brand-400">
              <i className="fas fa-spinner fa-spin" /> Uploading image...
            </span>
          ) : (
            'Rich text'
          )}
        </span>
      </div>

      <div
        ref={wrapper}
        className={cn('rich-text-editor', disabled && 'pointer-events-none opacity-60')}
        onPaste={handlePaste}
      >
        <QuillEditor
          theme="snow"
          value={html}
          readOnly={Boolean(disabled)}
          modules={modules}
          onChange={(next) => onChange(next)}
          placeholder="Write your article, add headings, lists, code, quotes and images..."
        />
      </div>

      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void insertImage(file);
          event.target.value = '';
        }}
      />

      {uploadError ? <p className="mt-1 text-xs text-red-400">{uploadError}</p> : null}
      {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
    </div>
  );
}
