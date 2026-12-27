import type { Metadata } from 'next';
import { Background } from '@/components/layout/Background';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { TechMarquee } from '@/components/sections/TechMarquee';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Education } from '@/components/sections/Education';
import { Certifications } from '@/components/sections/Certifications';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Blog } from '@/components/sections/Blog';
import { GitHub } from '@/components/sections/GitHub';
import { Contact } from '@/components/sections/Contact';
import { JsonLd } from '@/components/seo/JsonLd';
import { getPortfolioData, getProfile } from '@/lib/api';
import {
  buildMetadata,
  jsonLdProfilePage,
  profileDescription,
  profileTitle,
} from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return buildMetadata({
    profile,
    title: profileTitle(profile),
    description: profileDescription(profile),
    path: '/',
    titleAbsolute: true,
  });
}

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <>
      <JsonLd data={jsonLdProfilePage(data.profile)} />
      <Background />
      <Navbar name={data.profile.name} resumeUrl={data.profile.resumeUrl} social={data.profile.social} />

      <main>
        <Hero profile={data.profile} />
        <TechMarquee />
        <About profile={data.profile} />
        <Experience items={data.experience} />
        <Education items={data.education} />
        <Certifications items={data.certifications ?? []} />
        <Skills skills={data.skills} groups={data.skillGroups} />
        <Projects projects={data.projects} />
        <Blog posts={data.blog} />
        <GitHub stats={data.github} repos={data.repos} />
        <Contact profile={data.profile} />
      </main>

      <Footer profile={data.profile} />
    </>
  );
}
