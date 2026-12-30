'use client';

import Footer from '../../components/Footer';
import SiteHeader from '../../components/SiteHeader';
import ClientForm from '../../components/sections/ClientForm';

const contactChannels = [
  {
    title: 'WhatsApp',
    value: '+91 7052207833',
    href: 'https://wa.me/917052207833',
  },
  {
    title: 'Email',
    value: 'admin@gen-ji.me',
    href: 'mailto:admin@gen-ji.me',
  },
  {
    title: 'Call Window',
    value: '10 AM – 8 PM IST',
    href: '#contact-form',
  },
];

const expectations = [
  'Project scope and timeline recommendation',
  'Transparent budget estimate based on your goals',
  'Tech stack suggestion for scale and speed',
  'Next-step plan you can execute immediately',
];

const faqs = [
  {
    q: 'How fast will you respond?',
    a: 'Most inquiries are replied to within 24 hours with a practical next step.',
  },
  {
    q: 'Can you work on existing projects?',
    a: 'Yes. We can redesign, optimize, or scale your current website or software.',
  },
  {
    q: 'Do you only build websites?',
    a: 'No. We build websites, mobile apps, admin panels, and custom software systems.',
  },
];

export default function ContactPageClient() {
  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16 space-y-10">
        {/* Hero */}
        <section className="editorial-dark-band px-6 py-10 pb-14 md:px-12 md:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <span className="editorial-eyebrow !text-[#f36a21]">
                Contact Gen-Ji · Lucknow, India
              </span>
              <h1 className="font-display mt-3 text-[clamp(36px,5vw,70px)] font-medium leading-[0.96] tracking-[-0.06em] text-white">
                TELL US YOUR GOAL
                <span className="text-[#f36a21]">.</span>
                <br />
                WE&apos;LL BUILD IT RIGHT.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#bcbab6] md:text-base">
                Share your website, mobile app, SEO, or custom software
                requirement and get a clear roadmap, timeline, and execution
                plan.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact-form" className="editorial-pill group">
                  <span>Submit Requirement</span>
                  <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
                <a
                  href="https://wa.me/917052207833"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-[#444] px-5 py-2.5 text-xs font-bold text-white transition hover:border-white"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-[14px] border border-[#2f2f2c] bg-[#1a1a18] p-6">
              <p className="editorial-eyebrow !text-[#f36a21]">
                What you get on first call
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#ddd]">
                {expectations.map((item) => (
                  <li key={item}>
                    <span className="mr-2 font-bold text-[#f36a21]">↗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Direct Channels */}
        <section className="grid gap-4 md:grid-cols-3">
          {contactChannels.map((channel) => (
            <a
              key={channel.title}
              href={channel.href}
              className="group flex items-center justify-between rounded-[14px] border border-[#e5e3de] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#121211]"
            >
              <div>
                <p className="editorial-eyebrow">{channel.title}</p>
                <p className="font-display mt-2 text-xl font-medium text-[#121211]">
                  {channel.value}
                </p>
              </div>
              <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          ))}
        </section>

        {/* Project Brief Form */}
        <section
          id="contact-form"
          className="rounded-[16px] border border-[#dcd9d3] bg-white p-6 md:p-10"
        >
          <div className="mb-8">
            <span className="editorial-eyebrow block">Project Brief</span>
            <h2 className="font-display mt-2 text-[clamp(28px,3.6vw,44px)] font-medium tracking-[-0.05em]">
              SHARE YOUR REQUIREMENT
            </h2>
            <p className="mt-2 text-sm text-[#484744]">
              Fill this form once. We will respond with practical next steps.
            </p>
          </div>
          <ClientForm />
        </section>

        {/* FAQs */}
        <section className="border-t border-[#e5e3de] pt-10">
          <span className="editorial-eyebrow block">Common Questions</span>
          <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.04em]">
            FREQUENTLY ASKED
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {faqs.map((item) => (
              <article
                key={item.q}
                className="rounded-[14px] border border-[#dcd9d3] bg-white p-5"
              >
                <h3 className="font-display text-lg font-medium text-[#121211]">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#484744]">
                  {item.a}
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
