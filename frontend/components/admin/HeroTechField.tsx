'use client';

import type { ReactNode } from 'react';
import type { HeroTech } from '@/lib/types';
import { cn } from '@/lib/utils';

const COLORS = [
  { label: 'Cyan', value: 'text-cyan-400' },
  { label: 'Green', value: 'text-green-500' },
  { label: 'Yellow', value: 'text-yellow-400' },
  { label: 'Blue', value: 'text-blue-400' },
  { label: 'Orange', value: 'text-orange-400' },
  { label: 'Pink', value: 'text-pink-400' },
  { label: 'Red', value: 'text-red-400' },
  { label: 'Purple', value: 'text-purple-400' },
  { label: 'Emerald', value: 'text-emerald-400' },
  { label: 'Light', value: 'text-slate-100' },
];

const ICONS = [
  'devicon-react-original',
  'devicon-nodejs-plain',
  'devicon-python-plain',
  'devicon-typescript-plain',
  'devicon-javascript-plain',
  'devicon-nextjs-original',
  'devicon-express-original',
  'devicon-tailwindcss-original',
  'devicon-mongodb-plain',
  'devicon-postgresql-plain',
  'devicon-docker-plain',
  'devicon-amazonwebservices-plain-wordmark',
  'devicon-kubernetes-plain',
  'devicon-graphql-plain',
  'devicon-go-original-wordmark',
  'devicon-rust-original',
];

const inputBase =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60';

interface HeroTechFieldProps {
  id: string;
  label: ReactNode;
  value: unknown;
  disabled?: boolean;
  error?: string;
  help?: string;
  onChange: (value: HeroTech[]) => void;
}

function toItems(value: unknown): HeroTech[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item) => ({
      name: String(item.name ?? ''),
      icon: String(item.icon ?? ''),
      color: String(item.color ?? 'text-cyan-400'),
    }));
}

export function HeroTechField({
  id,
  label,
  value,
  disabled,
  error,
  help,
  onChange,
}: HeroTechFieldProps) {
  const items = toItems(value);
  const iconsId = `${id}-icons`;

  function update(index: number, patch: Partial<HeroTech>) {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)));
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target]!, next[index]!];
    onChange(next);
  }

  function add() {
    if (items.length >= 6) return;
    onChange([...items, { name: '', icon: 'devicon-nodejs-plain', color: 'text-green-500' }]);
  }

  return (
    <div>
      {label}
      <div className="space-y-2.5">
        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-6 text-center">
            <i className="fas fa-layer-group mb-2 block text-xl text-brand-400" />
            <p className="text-xs text-gray-400">
              No hero icons yet. Add the technologies you want orbiting your hero.
            </p>
          </div>
        ) : null}

        {items.map((item, index) => {
          const colors = COLORS.some((color) => color.value === item.color)
            ? COLORS
            : [...COLORS, { label: item.color || 'Custom', value: item.color }];

          return (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-white/15"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-950/40"
                  title={item.name || 'Technology preview'}
                >
                  <i className={cn(item.icon, item.color, 'text-2xl')} />
                </span>

                <div className="order-3 grid w-full min-w-0 gap-2 sm:order-none sm:w-auto sm:flex-1 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,0.7fr)]">
                  <input
                    aria-label="Technology name"
                    className={inputBase}
                    value={item.name}
                    disabled={disabled}
                    placeholder="Name, e.g. React"
                    onChange={(event) => update(index, { name: event.target.value })}
                  />
                  <input
                    aria-label="Devicon class"
                    className={cn(inputBase, 'font-mono text-xs')}
                    value={item.icon}
                    disabled={disabled}
                    list={iconsId}
                    spellCheck={false}
                    placeholder="devicon-react-original"
                    onChange={(event) => update(index, { icon: event.target.value })}
                  />
                  <select
                    aria-label="Icon color"
                    className={inputBase}
                    value={item.color}
                    disabled={disabled}
                    onChange={(event) => update(index, { color: event.target.value })}
                  >
                    {colors.map((color) => (
                      <option key={color.value} value={color.value}>
                        {color.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="order-2 flex items-center gap-1 sm:order-none">
                  <button
                    type="button"
                    onClick={() => move(index, -1)}
                    disabled={disabled || index === 0}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[11px] text-gray-400 transition hover:bg-white/10 hover:text-gray-200 disabled:opacity-30"
                    aria-label="Move technology up"
                  >
                    <i className="fas fa-arrow-up" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(index, 1)}
                    disabled={disabled || index === items.length - 1}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[11px] text-gray-400 transition hover:bg-white/10 hover:text-gray-200 disabled:opacity-30"
                    aria-label="Move technology down"
                  >
                    <i className="fas fa-arrow-down" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
                    disabled={disabled}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-[11px] text-red-400 transition hover:bg-red-500/20 disabled:opacity-30"
                    aria-label="Remove technology"
                  >
                    <i className="fas fa-trash" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <datalist id={iconsId}>
          {ICONS.map((icon) => (
            <option key={icon} value={icon} />
          ))}
        </datalist>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={add}
            disabled={disabled || items.length >= 6}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium transition hover:bg-white/10 disabled:opacity-50"
          >
            <i className="fas fa-plus" /> Add technology
          </button>
          <span className="text-[11px] text-gray-500">{items.length} / 6</span>
        </div>
      </div>

      {help ? <p className="mt-2 text-xs text-gray-500">{help}</p> : null}
      {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
    </div>
  );
}
