'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { motion } from 'framer-motion';
import Footer from '../../components/Footer';
import SiteHeader from '../../components/SiteHeader';
import { API_BASE_URL } from '../../lib/api';

type Service = {
  _id: string;
  title: string;
  description: string;
  image?: string;
  features?: string[];
};

const corePillars = [
  {
    num: 'Service 01',
    title: 'Build Your Website',
    desc: 'Responsive business websites, SaaS homepages, and landing pages engineered for clarity and conversion.',
    image: '/images/showcase-landing.jpg',
  },
  {
    num: 'Service 02',
    title: 'Launch Your App',
    desc: 'Custom web apps, internal dashboards, and mobile experiences built around real team workflows.',
    image: '/images/ld-commerce.webp',
  },
  {
    num: 'Service 03',
    title: 'Design That Works',
    desc: 'Editorial UI/UX systems, visual storytelling, and interactive prototypes that feel unmistakable.',
    image: '/images/showcase-uiux.jpg',
  },
  {
    num: 'Service 04',
    title: 'Grow & Maintain',
    desc: 'Technical SEO foundations, speed optimization, security updates, and ongoing engineering support.',
    image: '/images/ld-office.webp',
  },
];

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'We understand your goals, audience, and technical constraints.' },
  { num: '02', title: 'Strategy', desc: 'We map the information architecture, scope, and delivery milestones.' },
  { num: '03', title: 'Design', desc: 'We craft intentional, high-contrast interfaces and interactive flows.' },
  { num: '04', title: 'Development', desc: 'We build fast, accessible, production-grade Next.js & backend code.' },
  { num: '05', title: 'Testing', desc: 'We verify responsiveness, SEO metadata, forms, and edge cases.' },
  { num: '06', title: 'Launch & Support', desc: 'We deploy cleanly and provide ongoing maintenance as you scale.' },
];

export default function ServicesPageClient() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/services`)
      .then((res) => setServices(res.data?.services || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        {/* Hero — Clean Dot-Grid (no boxy bg) */}
        <section className="bg-dot-grid border-b border-[#e5e3de] pb-12 pt-4 md:pb-14">
          <span className="editorial-eyebrow block">Capabilities &amp; Offer</span>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <h1 className="font-display text-[clamp(38px,6vw,84px)] font-medium leading-[0.95] tracking-[-0.065em]">
              PRACTICAL DIGITAL
              <br />
              <span className="text-[#f36a21]">↗</span> SOLUTIONS
            </h1>
            <div>
              <p className="text-base leading-relaxed text-[#484744] md:text-lg">
                From conversion-focused websites to custom software and SEO
                foundations, we deliver fixed-scope work with transparent
                execution.
              </p>
              <Link href="/contact" className="editorial-pill-black group mt-5">
                <span>Schedule Consultation</span>
                <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="py-14 md:py-20">
          <span className="editorial-eyebrow block">Core Disciplines</span>
          <h2 className="font-display mt-2 mb-8 text-[clamp(32px,4.4vw,60px)] font-medium leading-[0.98] tracking-[-0.06em]">
            WHAT WE OFFER
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corePillars.map((item) => (
              <motion.article
                key={item.num}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-[14px] bg-[#f1f0ed] p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#aaa] px-2.5 py-1 text-[11px] font-semibold">
                      {item.num}
                    </span>
                    <span className="editorial-arrow">↗</span>
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-medium tracking-[-0.04em]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#484744]">
                    {item.desc}
                  </p>
                </div>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="mt-5 aspect-[16/10] w-full rounded-[10px] object-cover object-center"
                />
              </motion.article>
            ))}
          </div>
        </section>

        {/* Live API Services (if configured) */}
        {(loading || services.length > 0) && (
          <section className="pb-16">
            <span className="editorial-eyebrow block">Specialized Packages</span>
            <h2 className="font-display mt-2 mb-8 text-[clamp(28px,3.8vw,48px)] font-medium leading-[0.98] tracking-[-0.05em]">
              STUDIO CATALOG
            </h2>

            {loading ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-[14px] border border-[#dcd9d3] bg-[#f7f6f3] p-6"
                  >
                    <div className="h-44 w-full rounded-[10px] bg-[#e5e3de]" />
                    <div className="mt-4 h-6 w-2/3 rounded-md bg-[#e5e3de]" />
                    <div className="mt-3 h-3.5 w-full rounded-md bg-[#e5e3de]" />
                    <div className="mt-2 h-3.5 w-4/5 rounded-md bg-[#e5e3de]" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <motion.article
                    key={service._id}
                    whileHover={{ y: -4 }}
                    className="rounded-[14px] border border-[#dcd9d3] bg-white p-6"
                  >
                    {service.image && (
                      <img
                        src={service.image}
                        alt={service.title}
                        className="mb-4 h-44 w-full rounded-[10px] object-cover"
                      />
                    )}
                    <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#121211]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#484744]">
                      {service.description}
                    </p>
                    {service.features && service.features.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#eceae4] pt-4 text-xs font-medium text-[#121211]">
                        {service.features.map((f, idx) => (
                          <li key={`${service._id}-${idx}`}>
                            <span className="mr-1.5 text-[#f36a21]">↗</span>
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Process Dark Band */}
        <section className="editorial-dark-band px-6 py-10 pb-14 md:px-10 md:py-14">
          <span className="editorial-eyebrow !text-[#b6b4b0]">
            Execution Blueprint
          </span>
          <h2 className="font-display mt-2 text-[clamp(32px,4.2vw,56px)] font-medium leading-[0.98] tracking-[-0.06em]">
            OUR 6-STEP PROCESS
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article
                key={step.num}
                className="rounded-[14px] border border-[#2f2f2c] bg-[#1a1a18] p-6"
              >
                <span className="text-xs font-bold uppercase tracking-widest text-[#f36a21]">
                  Step {step.num}
                </span>
                <h3 className="font-display mt-2 text-2xl font-medium text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#b6b4b0]">
                  {step.desc}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
