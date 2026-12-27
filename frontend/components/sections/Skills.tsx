'use client';

import { useMemo, useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FilterTabs, type FilterOption } from '@/components/ui/FilterTabs';
import { SkillBar } from '@/components/ui/SkillBar';
import { SkillCard } from '@/components/cards/SkillCard';
import { cn } from '@/lib/utils';
import type { Skill, SkillCategory, SkillGroup } from '@/lib/types';

type Filter = 'all' | SkillCategory;

const FILTERS: FilterOption<Filter>[] = [
  { value: 'all', label: 'All' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'database', label: 'Database' },
  { value: 'devops', label: 'DevOps' },
  { value: 'tools', label: 'Tools' },
];

interface SkillsProps {
  skills: Skill[];
  groups: SkillGroup[];
}

export function Skills({ skills, groups }: SkillsProps) {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(
    () => (filter === 'all' ? skills : skills.filter((skill) => skill.category === filter)),
    [filter, skills],
  );

  return (
    <section id="skills" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="05. SKILLS"
            title="My"
            highlight="Tech Stack"
            subtitle="Technologies and tools I work with every day"
          />
        </Reveal>

        <Reveal className="mb-8 sm:mb-12">
          <FilterTabs options={FILTERS} value={filter} onChange={setFilter} />
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
          {filtered.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <Reveal key={group.title} className="min-w-0">
              <div className="glass rounded-2xl p-5 sm:p-6">
                <h3 className="mb-5 flex items-center gap-2 break-words text-base font-bold sm:text-lg">
                  <i className={cn(group.icon, group.accent)} /> {group.title}
                </h3>
                <div className="space-y-4">
                  {group.items.map((item) => (
                    <SkillBar
                      key={item.name}
                      name={item.name}
                      level={item.level}
                      accent={group.accent}
                      showLabel
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
