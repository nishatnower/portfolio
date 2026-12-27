'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

type ToastVariant = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
  duration: number;
}

interface ToastApi {
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

const ICONS: Record<ToastVariant, string> = {
  success: 'fa-circle-check',
  error: 'fa-circle-exclamation',
  info: 'fa-circle-info',
};

const ACCENTS: Record<ToastVariant, string> = {
  success: 'text-emerald-400',
  error: 'text-red-400',
  info: 'text-cyan-300',
};

const DEFAULT_DURATION = 4800;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counter = useRef(0);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const add = useCallback(
    (variant: ToastVariant, title: string, description?: string) => {
      const id = (counter.current += 1);
      const duration = DEFAULT_DURATION;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant, duration }]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), duration),
      );
    },
    [dismiss],
  );

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      success: (title, description) => add('success', title, description),
      error: (title, description) => add('error', title, description),
      info: (title, description) => add('info', title, description),
      dismiss,
    }),
    [add, dismiss],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[120] flex flex-col items-end gap-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-4 sm:max-w-sm"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.variant === 'error' ? 'alert' : 'status'}
            className="toast-item pointer-events-auto relative w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 p-4 pr-10 text-slate-100 shadow-2xl backdrop-blur-xl sm:w-[22rem]"
          >
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  'mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-white/5',
                  ACCENTS[toast.variant],
                )}
              >
                <i className={cn('fas', ICONS[toast.variant])} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-0.5 text-xs leading-relaxed text-gray-400">
                    {toast.description}
                  </p>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              className="absolute right-2 top-2 rounded-lg p-1.5 text-gray-500 transition hover:bg-white/10 hover:text-slate-100"
              aria-label="Dismiss notification"
            >
              <i className="fas fa-xmark text-xs" />
            </button>

            <span
              aria-hidden="true"
              className={cn(
                'toast-progress absolute bottom-0 left-0 h-0.5 w-full',
                toast.variant === 'error'
                  ? 'bg-gradient-to-r from-red-500 to-orange-400'
                  : toast.variant === 'info'
                    ? 'bg-gradient-to-r from-cyan-500 to-brand-500'
                    : 'bg-gradient-to-r from-emerald-500 to-cyan-400',
              )}
              style={{ animationDuration: `${toast.duration}ms` }}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider');
  }
  return context;
}
