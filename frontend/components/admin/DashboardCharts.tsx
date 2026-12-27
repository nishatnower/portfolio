'use client';

import { useEffect, useId, useState } from 'react';

function useMounted(delay = 0): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);
  return mounted;
}

export interface ChartSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: ChartSegment[];
  centerLabel: string;
  centerValue: number | string;
  size?: number;
  thickness?: number;
}

export function DonutChart({
  segments,
  centerLabel,
  centerValue,
  size = 184,
  thickness = 16,
}: DonutChartProps) {
  const mounted = useMounted(60);
  const total = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148,163,184,0.14)"
          strokeWidth={thickness}
        />
        {total > 0
          ? segments.map((segment) => {
              const portion = (Math.max(0, segment.value) / total) * circumference;
              const visible = Math.max(portion - 4, 0);
              const dash = mounted ? `${visible} ${circumference - visible}` : `0 ${circumference}`;
              const element = (
                <circle
                  key={segment.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={segment.color}
                  strokeWidth={thickness}
                  strokeLinecap="round"
                  strokeDasharray={dash}
                  strokeDashoffset={-offset}
                  className="donut-segment"
                />
              );
              offset += portion;
              return element;
            })
          : null}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-bold tracking-tight">{centerValue}</span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-gray-500">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}

interface ActivityChartProps {
  data: { date: string; count: number }[];
}

export function ActivityChart({ data }: ActivityChartProps) {
  const mounted = useMounted(120);
  const max = Math.max(1, ...data.map((day) => day.count));

  return (
    <div className="flex h-44 items-end gap-1.5 sm:gap-2">
      {data.map((day) => {
        const percentage = (day.count / max) * 100;
        const height = mounted ? Math.max(percentage, day.count > 0 ? 12 : 3) : 3;
        const weekday = new Date(`${day.date}T00:00:00Z`).toLocaleDateString('en-US', {
          weekday: 'short',
        });
        return (
          <div key={day.date} className="flex h-full flex-1 flex-col items-center gap-1.5">
            <span className="text-[10px] font-medium text-gray-500">
              {day.count > 0 ? day.count : ''}
            </span>
            <div className="relative flex w-full flex-1 items-end">
              <div
                title={`${day.count} message${day.count === 1 ? '' : 's'} on ${day.date}`}
                className="chart-bar w-full rounded-t-md bg-gradient-to-t from-brand-600/40 via-brand-500/70 to-cyan-400 transition hover:brightness-125"
                style={{ height: `${height}%` }}
              />
            </div>
            <span className="text-[10px] uppercase tracking-wide text-gray-500">{weekday}</span>
          </div>
        );
      })}
    </div>
  );
}

interface CategoryBarsProps {
  data: ChartSegment[];
}

export function CategoryBars({ data }: CategoryBarsProps) {
  const mounted = useMounted(160);
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-4">
      {data.map((item) => {
        const percentage = total > 0 ? (item.value / total) * 100 : 0;
        return (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 font-medium text-gray-300">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
              <span className="text-gray-500">{item.value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: mounted ? `${Math.max(percentage, item.value > 0 ? 4 : 0)}%` : '0%',
                  background: `linear-gradient(90deg, ${item.color}99, ${item.color})`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface ProgressRingProps {
  value: number;
  label?: string;
  size?: number;
  thickness?: number;
}

export function ProgressRing({ value, label, size = 128, thickness = 11 }: ProgressRingProps) {
  const mounted = useMounted(140);
  const gradientId = useId().replace(/:/g, '');
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = mounted ? circumference - (clamped / 100) * circumference : circumference;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={`ring-${gradientId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148,163,184,0.14)"
          strokeWidth={thickness}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#ring-${gradientId})`}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="chart-ring"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-bold">{Math.round(clamped)}%</span>
        {label ? (
          <span className="mt-0.5 text-[10px] uppercase tracking-wide text-gray-500">{label}</span>
        ) : null}
      </div>
    </div>
  );
}
