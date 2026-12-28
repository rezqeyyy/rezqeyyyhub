import type { Metadata, Viewport } from 'next';
import { Motion } from '../components/Motion';
import { Shell } from '../components/Shell';
import { site } from '../data/site';
import './globals.css';

const title = `${site.name} | ${site.role}`;
const og = { url: '/og.png', width: 1200, height: 630, alt: 'The name Rizqi Asan Masika in large letters, three of them turned over in colour' };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: site.name, title, description: site.description, url: './', images: [og] },
  twitter: { card: 'summary_large_image', title, description: site.description, images: [og] },
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
};
export const viewport: Viewport = { themeColor: '#e9eaec' };

const flags = `document.documentElement.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`;
const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Person', name: site.name, url: site.url, email: `mailto:${site.email}`,
  jobTitle: 'Informatics student, developer and designer', sameAs: site.socials.map((s) => s.href),
  alumniOf: ['Politeknik Negeri Jakarta', 'Management and Science University'].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/archivo-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/archivo-wide.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <Shell>{children}</Shell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <Motion />
      </body>
    </html>
  );
}
