import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | Gen-Ji Digital Studio',
  description:
    'Read the Gen-Ji Privacy Policy to understand how we collect, use, and protect your information across our website and client services.',
  alternates: { canonical: 'https://www.gen-ji.me/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        <article className="mx-auto max-w-4xl space-y-6">
          <header className="border-b border-[#e5e3de] pb-8">
            <p className="editorial-eyebrow !text-[#f36a21]">Legal</p>
            <h1 className="font-display mt-2 text-[clamp(36px,5vw,60px)] font-medium tracking-[-0.05em]">
              PRIVACY POLICY
            </h1>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#6a6965]">
              Last updated: April 27, 2026
            </p>
          </header>

          {[
            {
              title: 'Overview',
              body: 'This Privacy Policy explains how Gen-Ji Digital Studio collects, uses, stores, and protects personal information when you visit our website, submit forms, or engage with our services.',
            },
            {
              title: 'Information We Collect',
              body: 'We may collect contact details such as name, email, phone number, company details, project requirements, communication history, and technical usage data (such as browser type and page interactions).',
            },
            {
              title: 'How We Use Information',
              body: 'We use submitted information to respond to inquiries, provide quotes, deliver development services, improve website performance, maintain security, and communicate project updates.',
            },
            {
              title: 'Data Sharing',
              body: 'We do not sell personal data. We may share necessary data with trusted service providers (for hosting, analytics, and operations) only to the extent needed to run our business and deliver services.',
            },
            {
              title: 'Data Security',
              body: 'We implement reasonable technical and organizational safeguards to protect your information against unauthorized access, loss, or misuse. No internet transmission is fully risk-free, so we continuously improve our controls.',
            },
            {
              title: 'Your Rights',
              body: 'You may request access, correction, or deletion of your data by contacting us through our contact page. We will respond within a reasonable time in accordance with applicable laws.',
            },
          ].map((sec) => (
            <section
              key={sec.title}
              className="rounded-[14px] border border-[#dcd9d3] bg-white p-6"
            >
              <h2 className="font-display text-2xl font-medium tracking-[-0.03em]">
                {sec.title}
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-[#484744]">
                {sec.body}
              </p>
            </section>
          ))}

          <section className="rounded-[14px] bg-[#f1f0ed] p-6">
            <h2 className="font-display text-2xl font-medium tracking-[-0.03em]">
              Contact
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-[#484744]">
              For privacy-related queries, reach us via our{' '}
              <Link
                className="font-bold text-[#121211] underline decoration-[#f36a21] underline-offset-4 hover:text-[#f36a21]"
                href="/contact"
              >
                contact page
              </Link>
              .
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
