'use client';

import { motion } from 'framer-motion';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';

const featureGroups = [
  {
    num: '01',
    title: 'Public Website',
    features: [
      'Hero + editorial brand storytelling',
      'Services & capability overview',
      'Project & case study showcase',
      'Contact lead capture & routing',
    ],
  },
  {
    num: '02',
    title: 'Client Management',
    features: [
      'Validated form submissions',
      'Lead status tracking',
      'Admin visibility & notes',
      'Instant email notifications',
    ],
  },
  {
    num: '03',
    title: 'Admin Panel',
    features: [
      'Secure authentication',
      'Project CRUD operations',
      'Service catalog management',
      'Live dashboard metrics',
    ],
  },
  {
    num: '04',
    title: 'Platform Security',
    features: [
      'JWT & session protection',
      'Strict input validation',
      'Rate limiting',
      'Environment secret handling',
    ],
  },
];

const roadmap = [
  {
    phase: 'Phase 01',
    title: 'Launch the public website',
    desc: 'Create a distinctive editorial landing experience and capture qualified leads.',
  },
  {
    phase: 'Phase 02',
    title: 'Add workflow automation',
    desc: 'Streamline the admin workflow, client tracking, and content updates.',
  },
  {
    phase: 'Phase 03',
    title: 'Scale into operations',
    desc: 'Extend reporting, notifications, and custom business logic as you grow.',
  },
];

export default function FeaturesPageClient() {
  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pb-16">
        <PageHero
          eyebrow="Platform Capabilities"
          title="EVERYTHING IN ONE PLACE"
          description="Dedicated capabilities across public web experience, lead management, administration, and production security."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Features' },
          ]}
        />

        <section className="py-10">
          <div className="grid gap-5 md:grid-cols-2">
            {featureGroups.map((group, idx) => (
              <motion.article
                key={group.title}
                className="rounded-[14px] border border-[#e5e3de] bg-white p-6 md:p-8"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <span className="inline-block rounded-full border border-[#aaa] px-2.5 py-1 text-[11px] font-semibold">
                  {group.num}
                </span>
                <h2 className="font-display mt-4 text-3xl font-medium tracking-[-0.04em]">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#484744]">
                  {group.features.map((item) => (
                    <li key={item}>
                      <span className="mr-2 font-bold text-[#f36a21]">↗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="editorial-dark-band mt-6 px-6 py-10 pb-14 md:px-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="editorial-eyebrow !text-[#f36a21]">Why it matters</p>
              <h2 className="font-display mt-3 text-3xl font-medium tracking-[-0.04em] text-white">
                Features grouped by real business value.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#bcbab6]">
                Each module is designed to make the product clearer for clients
                and easier to manage for your team.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3 lg:col-span-8">
              {roadmap.map((item) => (
                <div
                  key={item.phase}
                  className="rounded-[14px] border border-[#2f2f2c] bg-[#1a1a18] p-6"
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-[#f36a21]">
                    {item.phase}
                  </p>
                  <h3 className="font-display mt-3 text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#b6b4b0]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
