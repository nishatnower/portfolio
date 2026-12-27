import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatCounter } from '@/components/ui/StatCounter';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';
import type { Profile } from '@/lib/types';

export function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="01. ABOUT ME"
            title="Get to"
            highlight="know me"
            subtitle="A brief introduction about who I am and what I do"
          />
        </Reveal>

        <div className="grid items-center gap-8 lg:grid-cols-5">
          <Reveal direction="right" className="lg:col-span-2">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500 to-cyan-500 opacity-30 blur-2xl" />
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600/20 to-cyan-500/20 glass p-1">
                <div className="relative h-full w-full overflow-hidden rounded-3xl bg-slate-900">
                  <Avatar
                    name={profile.name}
                    src={profile.avatarUrl}
                    className="h-full w-full"
                    textClassName="text-6xl sm:text-7xl"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                </div>
              </div>
              <div className="absolute -bottom-4 right-2 rounded-2xl glass p-4 sm:-bottom-6 sm:-right-6 sm:p-5">
                <div className="text-3xl font-bold gradient-text sm:text-4xl">
                  {profile.yearsExperience}+
                </div>
                <div className="text-xs text-gray-400">
                  Years of
                  <br />
                  Experience
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" className="min-w-0 lg:col-span-3">
            <h3 className="mb-4 break-words text-xl font-bold sm:text-2xl md:text-3xl">
              A dedicated <span className="gradient-text">Software Engineer</span> based in{' '}
              {profile.location}
            </h3>
            <p className="mb-4 leading-relaxed text-gray-400">
              As a Full-Stack Software Engineer, I specialize in building exceptional digital
              experiences that are fast, accessible, and visually appealing. With over{' '}
              {profile.yearsExperience} years of experience, I&apos;ve had the privilege of working
              with startups and established companies to bring their ideas to life.
            </p>
            <p className="mb-6 leading-relaxed text-gray-400">
              My journey in tech started with curiosity about how things work on the web, and has
              evolved into a deep passion for crafting clean, maintainable code. I believe great
              software is not just about functionality — it&apos;s about the experience, the details,
              and the impact it creates.
            </p>

            <div className="mb-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {profile.highlights.map((item, index) => (
                <div key={item.label} className="flex min-w-0 items-center gap-3">
                  <div
                    className={cn(
                      'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl',
                      index % 2 === 0 ? 'bg-brand-500/20' : 'bg-cyan-500/20',
                    )}
                  >
                    <i
                      className={cn(
                        item.icon,
                        index % 2 === 0 ? 'text-brand-400' : 'text-cyan-400',
                      )}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-gray-500">{item.label}</div>
                    <div className="break-words font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass card-hover rounded-2xl p-3 text-center sm:p-5"
                >
                  <StatCounter value={stat.value} className="mb-1 text-2xl sm:text-3xl" />
                  <div className="break-words text-[10px] leading-tight text-gray-400 sm:text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
