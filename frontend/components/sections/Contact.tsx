import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { ContactForm } from '@/components/contact/ContactForm';
import { assetUrl } from '@/lib/assets';
import type { Profile } from '@/lib/types';

export function Contact({ profile }: { profile: Profile }) {
  const items = [
    {
      icon: 'fas fa-envelope',
      gradient: 'from-brand-500 to-cyan-500',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: 'fas fa-phone',
      gradient: 'from-cyan-500 to-brand-500',
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^+\d]/g, '')}`,
    },
    {
      icon: 'fas fa-map-marker-alt',
      gradient: 'from-pink-500 to-brand-500',
      label: 'Location',
      value: profile.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="09. CONTACT"
            title="Let's"
            highlight="Connect"
            subtitle="Have a project in mind? Let's build something amazing together."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal direction="right" className="min-w-0 space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div key={item.label} className="glass card-hover rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient}`}
                  >
                    <i className={`${item.icon} text-xl text-white`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 text-xs text-gray-400">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block break-words font-medium transition [overflow-wrap:anywhere] hover:text-brand-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="block break-words font-medium [overflow-wrap:anywhere]">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <div className="glass rounded-2xl p-5 sm:p-6">
              <h3 className="mb-4 font-bold">Follow me</h3>
              <SocialLinks
                links={profile.social}
                gap="gap-3"
                itemClassName="h-11 w-11"
                iconClassName="text-lg"
                className="flex-wrap"
              />
            </div>

            {profile.ogImage ? (
              <div className="glass card-hover overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(profile.ogImage)}
                  alt={`${profile.name}${profile.role ? ` — ${profile.role}` : ''}`}
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1200/630] w-full object-cover"
                />
              </div>
            ) : null}
          </Reveal>

          <Reveal direction="left" className="min-w-0 lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
