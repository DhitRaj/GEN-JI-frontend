'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Footer from '../../components/Footer';
import SiteHeader from '../../components/SiteHeader';

const values = [
  {
    num: '01',
    title: 'Product-First Thinking',
    desc: 'Every feature is mapped to measurable business outcomes, not just code delivery. We focus on what actually moves the needle.',
  },
  {
    num: '02',
    title: 'Engineering Quality',
    desc: 'Scalable architecture, secure APIs, fast Core Web Vitals, and maintainable code standards built to last.',
  },
  {
    num: '03',
    title: 'Clear Communication',
    desc: 'Transparent timelines, weekly milestone updates, and zero hidden surprises. Always aligned with your team.',
  },
];

export default function AboutPageClient() {
  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        {/* Hero — Clean Dot-Grid (no boxy bg) */}
        <section className="bg-dot-grid pb-12 pt-4 md:pb-16">
          <span className="editorial-eyebrow block">
            Independent Digital Studio · Lucknow, India
          </span>
          <div className="mt-4 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <h1 className="font-display text-[clamp(38px,6vw,84px)] font-medium leading-[0.95] tracking-[-0.065em]">
              DESIGN MEETS
              <br />
              <span className="text-[#f36a21]">↗</span> RELIABLE ENGINEERING
            </h1>
            <p className="text-base leading-relaxed text-[#484744] md:text-lg">
              Gen-Ji is an independent digital studio passionate about creating
              distinctive web experiences, mobile apps, and scalable software
              systems that help ambitious teams grow.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-[1.4fr_1fr]">
            <div className="overflow-hidden rounded-[16px]">
              <img
                src="/images/ld-team.webp"
                alt="Gen-Ji studio team collaborating"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div className="overflow-hidden rounded-[16px]">
              <img
                src="/images/ld-office.webp"
                alt="Modern collaborative workspace"
                className="aspect-[4/3.6] w-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 md:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="editorial-eyebrow block">Our Mission</span>
              <h2 className="font-display mt-3 text-[clamp(32px,4.2vw,56px)] font-medium leading-[0.98] tracking-[-0.06em]">
                LONG-TERM PARTNERSHIPS OVER ONE-OFF CODE.
              </h2>
            </div>
            <div className="border-l-2 border-[#f36a21] pl-6 md:pl-10 lg:col-span-7">
              <p className="font-display text-xl font-medium leading-snug text-[#121211] md:text-2xl">
                To empower businesses with considered digital products that
                transform ideas into reality and drive measurable success.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#484744] md:text-base">
                We believe in building long-term partnerships with our clients,
                delivering not just clean interfaces and code, but complete
                systems that solve real operational and growth problems.
              </p>
            </div>
          </div>
        </section>

        {/* Values in Dark Monolith */}
        <section className="editorial-dark-band px-6 py-10 pb-14 md:px-10 md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="editorial-eyebrow !text-[#b6b4b0]">
                How we operate
              </span>
              <h2 className="font-display mt-2 text-[clamp(32px,4.2vw,56px)] font-medium leading-[0.98] tracking-[-0.06em]">
                OUR CORE VALUES
              </h2>
            </div>
            <Link href="/services" className="editorial-pill group">
              <span>Explore Services</span>
              <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <motion.article
                key={value.title}
                whileHover={{ y: -4 }}
                className="rounded-[14px] border border-[#2f2f2c] bg-[#1a1a18] p-6"
              >
                <span className="inline-block rounded-full border border-[#454540] px-3 py-1 text-[11px] font-bold text-[#f36a21]">
                  {value.num}
                </span>
                <h3 className="font-display mt-5 text-2xl font-medium tracking-[-0.03em] text-white">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b6b4b0]">
                  {value.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section className="py-16 md:py-20">
          <div className="rounded-[18px] border border-[#dcd9d3] bg-white p-6 md:p-10">
            <span className="editorial-eyebrow block">Leadership</span>
            <h2 className="font-display mt-2 text-[clamp(30px,4vw,52px)] font-medium leading-[0.98] tracking-[-0.06em]">
              MEET THE FOUNDER
            </h2>

            <div className="mt-8 grid items-center gap-8 md:grid-cols-[240px_1fr]">
              <div className="overflow-hidden rounded-[14px] bg-[#f1f0ed]">
                <img
                  src="/images/founder-hero.jpg"
                  alt="Dhiraj Yadav — CEO & Founder"
                  className="aspect-[3/3.6] w-full object-cover object-top"
                />
              </div>
              <div>
                <h3 className="font-display text-3xl font-medium tracking-[-0.04em] text-[#121211]">
                  Dhiraj Yadav
                </h3>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-[#f36a21]">
                  CEO &amp; Founder · Gen-Ji Digital Studio
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#484744]">
                  With years of hands-on experience in web engineering, product
                  design, and scalable systems, Dhiraj leads Gen-Ji with a focus
                  on building digital products that look distinctive and perform
                  reliably in production.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/917052207833"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-pill-black group"
                  >
                    <span>WhatsApp Direct</span>
                    <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                  <Link href="/contact" className="editorial-pill">
                    Start a Project
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-[16px] bg-[#a83e16] p-8 text-white md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="editorial-eyebrow !text-[#fbd6c8]">
                Ready to collaborate
              </span>
              <h2 className="font-display mt-2 text-[clamp(30px,4vw,52px)] font-medium leading-[0.98] tracking-[-0.05em]">
                LET&apos;S BUILD SOMETHING MEANINGFUL.
              </h2>
            </div>
            <Link href="/contact" className="editorial-pill group shrink-0">
              <span>Get In Touch</span>
              <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
