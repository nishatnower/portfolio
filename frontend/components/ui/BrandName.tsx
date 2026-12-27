import { cn } from '@/lib/utils';

function splitName(name: string): { first: string; rest: string } {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: 'Portfolio', rest: '' };
  return { first: parts[0]!, rest: parts.slice(1).join(' ') };
}

export function initialOf(name: string): string {
  return splitName(name).first.charAt(0).toUpperCase();
}

export function BrandName({ name, className }: { name: string; className?: string }) {
  const { first, rest } = splitName(name);

  if (!rest) {
    return <span className={cn(className, 'gradient-text')}>{first}</span>;
  }

  return (
    <span className={className}>
      {first} <span className="gradient-text">{rest}</span>
    </span>
  );
}
