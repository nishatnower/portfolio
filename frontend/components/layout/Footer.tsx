import { SocialLinks } from '@/components/ui/SocialLinks';
import { BackToTop } from '@/components/ui/BackToTop';
import { BrandName, initialOf } from '@/components/ui/BrandName';
import type { Profile } from '@/lib/types';

interface FooterProps {
  profile: Profile;
}

const QUICK_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative border-t border-white/10 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="mb-4 flex min-w-0 items-center gap-2">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 font-bold">
                {initialOf(profile.name)}
              </div>
              <BrandName
                name={profile.name}
                className="min-w-0 max-w-[15rem] truncate text-lg font-bold"
              />
            </div>
            <p className="mb-4 max-w-md break-words text-sm leading-relaxed text-gray-400">
              {profile.role} passionate about building beautiful, performant, and accessible
              digital experiences.
            </p>
            <SocialLinks
              links={profile.social}
              itemClassName="h-10 w-10"
              iconClassName="text-base"
              className="flex-wrap"
            />
          </div>

          <div>
            <h4 className="mb-4 font-bold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-gray-400 transition hover:text-brand-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h4 className="mb-4 font-bold">Get in Touch</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <i className="fas fa-envelope mt-1 flex-shrink-0 text-brand-400" />
                <span className="min-w-0 break-all">{profile.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="fas fa-map-marker-alt mt-1 flex-shrink-0 text-brand-400" />
                <span className="min-w-0 break-words">{profile.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="break-words text-center text-sm text-gray-400 sm:text-left">
            © {new Date().getFullYear()} {profile.name}. Crafted with{' '}
            <i className="fas fa-heart text-red-400" /> and lots of ☕
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
