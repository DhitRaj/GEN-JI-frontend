import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

const siteUrl = 'https://www.gen-ji.me';
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Gen-Ji Digital Studio',
  title: {
    default: 'Gen-Ji.dev | Creative Digital Studio — Websites, Apps, SEO & Software',
    template: '%s | Gen-Ji Digital Studio',
  },
  description:
    'Gen-Ji Digital Studio is an independent digital studio in Lucknow, India building conversion-focused websites, apps, custom software, and SEO systems.',
  keywords: [
    'gen-ji',
    'gen ji',
    'genji',
    'gen ji digital studio',
    'B2B SaaS website design',
    'AI startup website agency',
    'conversion website agency India',
    'Lucknow digital studio',
    'productized web design',
  ],
  authors: [{ name: 'Gen-Ji Team', url: siteUrl }],
  creator: 'Gen-Ji Digital Studio',
  publisher: 'Gen-Ji Digital Studio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Gen-Ji Digital Studio',
    title: 'Gen-Ji.dev | Creative Digital Studio',
    description:
      'Independent digital studio in Lucknow, India building websites, mobile apps, custom software, and SEO growth systems.',
    images: [
      {
        url: '/images/founder-hero.jpg',
        width: 864,
        height: 1152,
        alt: 'Gen-Ji Digital Studio',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gen-Ji.dev | Creative Digital Studio',
    description:
      'We turn ambitious ideas into reliable digital products — websites, apps, SEO, and ongoing maintenance.',
    images: ['/images/founder-hero.jpg'],
    creator: '@genji_studio',
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
  category: 'technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Gen-Ji Digital Studio',
    alternateName: ['Gen Ji', 'Genji', 'GEN JI', 'Gen-Ji.dev'],
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description:
      'Independent digital studio in Lucknow, India building websites, apps, custom software, and SEO growth systems.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://twitter.com/genji_studio',
      'https://linkedin.com/company/genji-studio',
      'https://github.com/genji-studio',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      url: `${siteUrl}/contact`,
      availableLanguage: ['English', 'Hindi'],
    },
    areaServed: 'IN',
    serviceType: [
      'Website Development',
      'App Development',
      'UI/UX Design',
      'SEO & Growth',
      'Custom Software',
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="relative isolate min-h-screen overflow-x-hidden bg-white text-[#121211] antialiased selection:bg-[#f36a21] selection:text-white">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
