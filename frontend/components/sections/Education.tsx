import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EducationCard } from '@/components/cards/EducationCard';
import type { Education as EducationType } from '@/lib/types';

export function Education({ items }: { items: EducationType[] }) {
  const degrees = items.filter((item) => !item.footerIcon);
  if (degrees.length === 0) return null;

  return (
    <section id="education" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="03. EDUCATION"
            title="Academic"
            highlight="Background"
            subtitle="My educational journey and qualifications"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {degrees.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <EducationCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
