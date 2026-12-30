import type { Metadata } from 'next';
import PremiumHomepage from '../components/home/PremiumHomepage';

export const metadata: Metadata = {
  title: 'Gen-Ji.dev | Creative Digital Studio — Websites, Apps, SEO & Software',
  description:
    'Gen-Ji Digital Studio in Lucknow, India builds conversion-focused websites, mobile apps, custom software, and SEO growth systems.',
  keywords: [
    'gen ji',
    'gen-ji',
    'genji',
    'creative digital studio Lucknow',
    'B2B SaaS website design',
    'AI startup website agency',
    'web development India',
    'UI UX design studio',
  ],
  alternates: {
    canonical: 'https://www.gen-ji.me',
  },
  openGraph: {
    title: 'Gen-Ji.dev | Creative Digital Studio',
    description:
      'We turn ideas into reliable digital products — websites, apps, UI/UX, SEO, and ongoing technical support.',
    url: 'https://www.gen-ji.me',
    type: 'website',
    images: [{ url: '/images/founder-hero.jpg', width: 864, height: 1152, alt: 'Gen-Ji Digital Studio' }],
  },
};

export default function Home() {
  return <PremiumHomepage />;
}
