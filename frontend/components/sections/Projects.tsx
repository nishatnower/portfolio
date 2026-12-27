'use client';

import { useMemo, useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FilterTabs, type FilterOption } from '@/components/ui/FilterTabs';
import { ProjectCard } from '@/components/cards/ProjectCard';
import type { Project, ProjectCategory } from '@/lib/types';

type Filter = 'all' | ProjectCategory;

const FILTERS: FilterOption<Filter>[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'web', label: 'Web Apps' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'ai', label: 'AI / ML' },
  { value: 'saas', label: 'SaaS' },
];

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(
    () =>
      filter === 'all' ? projects : projects.filter((project) => project.category === filter),
    [filter, projects],
  );

  return (
    <section id="projects" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="06. PROJECTS"
            title="Featured"
            highlight="Work"
            subtitle="A selection of projects I've built and contributed to"
          />
        </Reveal>

        <Reveal className="mb-8 sm:mb-10">
          <FilterTabs options={FILTERS} value={filter} onChange={setFilter} />
        </Reveal>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Reveal key={project.id} className="min-w-0">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center sm:mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl glass px-5 py-2.5 text-sm font-medium transition hover:bg-white/10 sm:px-6 sm:py-3 sm:text-base"
          >
            View All Projects <i className="fas fa-arrow-right" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
