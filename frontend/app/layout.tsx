import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { JsonLd } from '@/components/seo/JsonLd';
import { getProfile } from '@/lib/api';
import {
  jsonLdPerson,
  jsonLdWebsite,
  profileDescription,
  profileKeywords,
  profileTitle,
  siteUrlFor,
  socialImageUrl,
} from '@/lib/seo';
import './globals.css';
import 'react-quill/dist/quill.snow.css';

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const name = profile.name.trim() || 'Portfolio';
  const title = profileTitle(profile);
  const description = profileDescription(profile);
  const siteUrl = siteUrlFor(profile);
  const image = socialImageUrl(profile, siteUrl);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s — ${name}`,
    },
    description,
    keywords: profileKeywords(profile),
    authors: [{ name }],
    creator: name,
    publisher: name,
    applicationName: name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: name,
      url: `${siteUrl}/`,
      locale: 'en_US',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const profile = await getProfile();

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-600-normal.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-700-normal.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@latest/latin-400-normal.css"
        />
      </head>
      <body className="antialiased">
        <JsonLd data={[jsonLdPerson(profile), jsonLdWebsite(profile)]} />
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
