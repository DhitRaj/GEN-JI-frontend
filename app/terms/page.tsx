import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Gen-Ji Digital Studio',
  description:
    'Read the Terms and Conditions for using the Gen-Ji website and engaging with our software development services.',
  alternates: { canonical: 'https://www.gen-ji.me/terms' },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        <article className="mx-auto max-w-4xl space-y-6">
          <header className="border-b border-[#e5e3de] pb-8">
            <p className="editorial-eyebrow !text-[#f36a21]">Legal</p>
            <h1 className="font-display mt-2 text-[clamp(36px,5vw,60px)] font-medium tracking-[-0.05em]">
              TERMS &amp; CONDITIONS
            </h1>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#6a6965]">
              Last updated: April 27, 2026
            </p>
          </header>

          {[
            {
              title: 'Acceptance of Terms',
              body: 'By using the Gen-Ji website or engaging our services, you agree to these Terms and all applicable laws. If you do not agree, please discontinue use of the website and services.',
            },
            {
              title: 'Services',
              body: 'Gen-Ji provides web development, software engineering, product design, and related consulting services. Final project scope, timelines, and deliverables are governed by signed proposals or agreements.',
            },
            {
              title: 'Intellectual Property',
              body: 'Unless otherwise agreed in writing, all intellectual property related to our frameworks, internal tooling, and brand assets remains with Gen-Ji. Client project IP transfer terms are defined in project contracts.',
            },
            {
              title: 'Payments and Invoicing',
              body: 'Payment schedules, invoice cycles, and accepted methods are defined in service agreements. Delayed payments may affect delivery schedules and support timelines.',
            },
            {
              title: 'Limitation of Liability',
              body: 'To the maximum extent allowed by law, Gen-Ji is not liable for indirect or consequential damages arising from website use or project delays caused by dependencies outside our control.',
            },
            {
              title: 'Changes to Terms',
              body: 'We may update these Terms from time to time. Continued usage of the website or services after updates indicates acceptance of revised terms.',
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
              For legal questions, contact us through our{' '}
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
