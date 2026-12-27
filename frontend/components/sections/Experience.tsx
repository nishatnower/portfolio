import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ExperienceItem } from '@/components/cards/ExperienceItem';
import type { Experience as ExperienceType } from '@/lib/types';

export function Experience({ items }: { items: ExperienceType[] }) {
  return (
    <section id="experience" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="02. EXPERIENCE"
            title="My"
            highlight="Journey"
            subtitle="A timeline of my professional career and growth"
          />
        </Reveal>

        <div className="relative">
          <div className="timeline-line absolute bottom-0 left-4 top-0 w-0.5 md:left-1/2 md:-translate-x-1/2" />
          {items.map((item, index) => (
            <Reveal key={item.id}>
              <ExperienceItem item={item} cardOnRight={index % 2 === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
