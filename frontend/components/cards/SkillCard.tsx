import { SkillBar } from '@/components/ui/SkillBar';
import { cn } from '@/lib/utils';
import type { Skill } from '@/lib/types';

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className="glass card-hover group cursor-pointer rounded-2xl p-4 sm:p-5">
      <div className="flex flex-col items-center gap-3 text-center">
        <i
          className={cn(
            skill.icon,
            skill.color,
            'text-4xl transition-transform group-hover:scale-110 sm:text-5xl',
          )}
        />
        <div className="w-full min-w-0">
          <div className="mb-2 break-words text-xs font-medium sm:text-sm">{skill.name}</div>
          <SkillBar level={skill.level} height="h-1.5" />
        </div>
      </div>
    </div>
  );
}
