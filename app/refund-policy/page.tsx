import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Refund Policy | Gen-Ji Digital Studio',
  description:
    'Read the Gen-Ji Refund Policy for project deposits, milestone payments, and cancellation terms.',
  alternates: { canonical: 'https://www.gen-ji.me/refund-policy' },
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        <article className="mx-auto max-w-4xl space-y-6">
          <header className="border-b border-[#e5e3de] pb-8">
            <p className="editorial-eyebrow !text-[#f36a21]">Legal</p>
            <h1 className="font-display mt-2 text-[clamp(36px,5vw,60px)] font-medium tracking-[-0.05em]">
              REFUND POLICY
            </h1>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#6a6965]">
              Last updated: April 27, 2026
            </p>
          </header>

          {[
            {
              title: 'Project Deposits',
              body: 'Initial deposits reserve planning and engineering capacity and are generally non-refundable once discovery and planning work has started.',
            },
            {
              title: 'Milestone Billing',
              body: 'Milestone invoices correspond to completed work stages. Refund requests are evaluated based on the amount of completed and delivered work at the time of request.',
            },
            {
              title: 'Cancellation',
              body: 'If a project is canceled mid-way, billable effort up to cancellation date remains payable. Any eligible refund is processed after accounting for completed work and non-recoverable third-party costs.',
            },
            {
              title: 'Disputes',
              body: 'In case of billing disputes, please contact us first. We aim to resolve concerns transparently through documented deliverables, timelines, and agreed scope.',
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
              For refund-related requests, submit details via our{' '}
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
