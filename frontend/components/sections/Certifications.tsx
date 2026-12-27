import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CertificationCard } from '@/components/cards/CertificationCard';
import type { Certification } from '@/lib/types';

export function Certifications({ items }: { items: Certification[] }) {
  if (items.length === 0) return null;

  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="04. CERTIFICATIONS"
            title="Professional"
            highlight="Credentials"
            subtitle="Industry certifications that back my hands-on cloud and platform experience"
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <CertificationCard certification={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
