import { Reveal } from '@/components/ui/Reveal';
import { Typewriter } from '@/components/ui/Typewriter';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { Avatar } from '@/components/ui/Avatar';
import type { HeroTech, Profile } from '@/lib/types';

const FALLBACK_HERO_TECH: HeroTech[] = [
  { name: 'React', icon: 'devicon-react-original', color: 'text-cyan-400' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain', color: 'text-green-500' },
  { name: 'Python', icon: 'devicon-python-plain', color: 'text-yellow-400' },
];

function TechOrbit({
  items,
  projectCount,
  name,
  avatarUrl,
}: {
  items: HeroTech[];
  projectCount: number;
  name: string;
  avatarUrl: string;
}) {
  const techs = items.length > 0 ? items.slice(0, 6) : FALLBACK_HERO_TECH;

  return (
    <div className="relative h-64 w-64 sm:h-[26rem] sm:w-[26rem] lg:h-[28rem] lg:w-[28rem]">
      <div className="absolute inset-[10%] rounded-full bg-gradient-to-br from-brand-500/30 via-cyan-400/20 to-transparent blur-3xl" />

      <div className="absolute inset-[4%] animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-brand-500/30" />
      <div className="absolute inset-[15%] animate-[spin_20s_linear_infinite_reverse] rounded-full border border-dashed border-cyan-400/25" />
      <div className="absolute inset-[19%] rounded-full border border-white/10 bg-slate-950/50 shadow-[0_0_80px_rgba(6,182,212,0.2)] backdrop-blur-md" />

      <div className="absolute inset-[24%] rounded-full bg-gradient-to-br from-brand-600 via-brand-500 to-cyan-500 p-[5px] shadow-[0_0_60px_rgba(139,92,246,0.5)]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-950">
          <Avatar
            name={name}
            src={avatarUrl}
            className="h-full w-full"
            textClassName="text-3xl sm:text-6xl"
          />
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
        </div>
      </div>

      {techs.map((tech, index) => {
        const startAngle = techs.length % 2 === 0 ? -90 + 180 / techs.length : -90;
        const angle = (startAngle + (360 / techs.length) * index) * (Math.PI / 180);
        const left = 50 + Math.cos(angle) * 40;
        const top = 50 + Math.sin(angle) * 40;

        return (
          <div
            key={`${tech.name}-${index}`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <div className="animate-float" style={{ animationDelay: `${index * 0.45}s` }}>
              <div
                className="glass flex min-w-[54px] flex-col items-center gap-1 rounded-2xl px-1.5 py-1.5 shadow-xl transition hover:scale-105 sm:min-w-[78px] sm:px-2.5 sm:py-2.5"
                title={tech.name}
              >
                <i className={`${tech.icon} ${tech.color} text-base sm:text-2xl`} />
                <span className="max-w-[58px] truncate text-[8px] font-medium text-gray-300 sm:max-w-[80px] sm:text-[10px]">
                  {tech.name}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      <div className="absolute -bottom-8 left-1/2 hidden -translate-x-1/2 rounded-2xl glass p-3 sm:block">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500">
            <i className="fas fa-code text-lg text-slate-50" />
          </div>
          <div>
            <div className="text-xl font-bold gradient-text">{projectCount}+</div>
            <div className="text-[10px] text-gray-400">Projects Built</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const [firstName, ...rest] = profile.name.split(' ');
  const lastName = rest.join(' ');
  const projectCount = profile.stats[0]?.value ?? 50;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pb-16 pt-24 supports-[height:100svh]:min-h-[100svh] sm:px-6 sm:pb-20 sm:pt-28 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <Reveal direction="right" className="order-1 min-w-0">
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full glass px-3 py-1.5 sm:px-4 sm:py-2">
            <span className="h-2 w-2 flex-shrink-0 animate-pulse rounded-full bg-green-400" />
            <span className="break-words text-xs text-gray-300 sm:text-sm">{profile.tagline}</span>
          </div>

          <h1 className="mb-4 break-words text-[2.1rem] font-bold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Hi, I&apos;m <span className="gradient-text">{firstName}</span>
            <br />
            <span className="gradient-text">{lastName}</span>
          </h1>

          <div className="mb-6 min-h-[2.5rem] break-words text-lg font-semibold text-gray-300 sm:min-h-[2.75rem] sm:text-2xl lg:text-3xl">
            <span>I&apos;m a </span>
            <Typewriter words={profile.roles} className="gradient-text" />
          </div>

          <p className="mb-8 max-w-xl break-words text-base leading-relaxed text-gray-400 sm:text-lg">
            {profile.bio}
          </p>

          <div className="mb-8 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#projects"
              className="btn-shine glow-btn flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white sm:px-6 sm:py-3 sm:text-base"
            >
              <i className="fas fa-rocket" /> View Projects
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-xl glass px-5 py-2.5 text-sm font-medium transition hover:bg-white/10 sm:px-6 sm:py-3 sm:text-base"
            >
              <i className="fas fa-paper-plane" /> Contact Me
            </a>
            <a
              href={profile.resumeUrl}
              className="flex items-center gap-2 rounded-xl glass px-5 py-2.5 text-sm font-medium transition hover:bg-white/10 sm:px-6 sm:py-3 sm:text-base"
            >
              <i className="fas fa-download" /> Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="text-xs text-gray-400 sm:text-sm">Follow me</span>
            <div className="h-px w-8 bg-gray-600" />
            <SocialLinks
              links={profile.social}
              gap="gap-2 sm:gap-3"
              itemClassName="h-9 w-9 sm:h-10 sm:w-10"
            />
          </div>
        </Reveal>

        <Reveal direction="left" className="order-2 flex min-w-0 justify-center">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 opacity-25 blur-3xl" />
            <div className="relative">
              <TechOrbit
                items={profile.heroTech ?? []}
                projectCount={projectCount}
                name={profile.name}
                avatarUrl={profile.avatarUrl}
              />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-xs tracking-widest text-gray-400">SCROLL</span>
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-gray-500 pt-2">
          <div className="h-2 w-1 animate-bounce rounded-full bg-brand-500" />
        </div>
      </div>
    </section>
  );
}
