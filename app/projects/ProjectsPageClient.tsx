'use client';

import axios from 'axios';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import Footer from '../../components/Footer';
import SiteHeader from '../../components/SiteHeader';
import { API_BASE_URL } from '../../lib/api';
import { trackEvent } from '../../components/VercelTelemetry';

type Project = {
  _id: string;
  title: string;
  description: string;
  techStack: string[];
  image?: string;
  liveUrl?: string;
  featured?: boolean;
};

const motionReelProjects = [
  {
    id: 'premier-resort',
    title: 'Premier Resort',
    category: 'Luxury Hospitality',
    description:
      'Editorial resort showcase and suite booking experience crafted with warm cinematic pacing.',
    poster: '/media/reels/premier-resort-cover.png',
    video: '/media/reels/premier-resort-reel.mp4',
    techStack: ['Next.js', 'Motion UI', 'Booking Flow'],
  },
  {
    id: 'medica-plus',
    title: 'Medica Plus',
    category: 'Healthcare & Pharmacy',
    description:
      'Modern medical commerce and pharmacy storefront built for trust, speed, and mobile ordering.',
    poster: '/media/reels/medica-plus-cover.png',
    video: '/media/reels/medica-plus-reel.mp4',
    techStack: ['React', 'E-Commerce', 'Healthcare UX'],
  },
  {
    id: 'aurel',
    title: 'Aurel Timepieces',
    category: 'Luxury D2C',
    description:
      'High-contrast luxury watch brand launch with macro product storytelling and refined typography.',
    poster: '/media/reels/aurel-cover.jpg',
    video: '/media/reels/aurel-vs-reel.mp4',
    techStack: ['Brand Design', 'D2C Storefront', 'Motion'],
  },
  {
    id: 'noore-jewel',
    title: 'Noore Jewel',
    category: 'Fine Jewellery',
    description:
      'Bridal and heritage jewellery digital flagship featuring editorial lookbooks and tactile UI.',
    poster: '/media/reels/noore-cover.jpg',
    video: '/media/reels/noore-jewel-reel.mp4',
    techStack: ['Editorial UI', 'Catalog System', 'SEO'],
  },
  {
    id: 'sola',
    title: 'Sola Botanicals',
    category: 'Skincare & Wellness',
    description:
      'Sunlit organic skincare storefront pairing calm visual rhythm with high-converting product pages.',
    poster: '/media/reels/sola-cover.jpg',
    video: '/media/reels/sola-editorial-reel.mp4',
    techStack: ['Next.js', 'D2C Commerce', 'Storytelling'],
  },
  {
    id: 'kairo',
    title: 'Kairo Roasters',
    category: 'Specialty Coffee',
    description:
      'Craft coffee & gear experience built around tactile product photography and subscription flows.',
    poster: '/media/reels/kairo-cover.jpg',
    video: '/media/reels/kairo-reel.mp4',
    techStack: ['React', 'Subscriptions', 'Brand Identity'],
  },
];

const d2cCaseStudy = {
  title: 'Scalable Multi-Vendor E-commerce Ecosystem (D2C)',
  challenge:
    'The client needed to manage multiple sellers, high product volume, and storefront updates without slowing operations or depending on engineering for routine changes.',
  solution: [
    'Built a reliable frontend using React.js and TypeScript for safer, predictable UI behavior.',
    'Implemented vendor-side product workflows including bulk upload to reduce manual listing effort.',
    'Developed centralized admin controls for multi-store supervision and live banner management.',
    'Validated API flows with Postman to reduce integration bugs before release.',
  ],
  tech: ['React.js', 'TypeScript', 'REST API Integration', 'Postman'],
  impact: [
    'Reduced manual product onboarding effort through bulk upload tooling.',
    'Enabled faster marketing updates with admin-managed banner controls.',
    'Created a scalable base for multi-seller operations and future growth.',
  ],
};

function getProjectImage(title: string, provided?: string, idx = 0): string {
  if (provided) return provided;
  const t = title.toLowerCase();
  if (t.includes('shop') || t.includes('ecom') || t.includes('d2c')) return '/images/ld-commerce.webp';
  if (t.includes('health') || t.includes('medica')) return '/media/reels/medica-plus-cover.png';
  if (t.includes('edu') || t.includes('learn')) return '/images/ld-student.webp';
  if (t.includes('resort') || t.includes('tour') || t.includes('travel')) return '/media/reels/premier-resort-cover.png';
  if (t.includes('food') || t.includes('coffee')) return '/media/reels/kairo-cover.jpg';
  if (t.includes('real') || t.includes('finance')) return '/images/ld-building.webp';
  const fallbacks = ['/images/showcase-landing.jpg', '/images/showcase-uiux.jpg', '/images/ld-office.webp', '/images/ld-team.webp'];
  return fallbacks[idx % fallbacks.length];
}

export default function ProjectsPageClient() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [activeReelId, setActiveReelId] = useState<string | null>(null);

  const skTourLiveUrl = 'https://sk-tour-and-travel.vercel.app/';

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/projects`)
      .then((res) => setProjects(res.data?.projects || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [projects]
  );

  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        {/* Hero */}
        <section className="bg-dot-grid border-b border-[#e5e3de] pb-12 pt-4 md:pb-14">
          <span className="editorial-eyebrow block">
            Selected Work &amp; Case Studies
          </span>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <h1 className="font-display text-[clamp(38px,6vw,84px)] font-medium leading-[0.95] tracking-[-0.065em]">
              WORK BUILT TO
              <br />
              <span className="text-[#f36a21]">↗</span> PERFORM
            </h1>
            <p className="text-base leading-relaxed text-[#484744] md:text-lg">
              50+ projects delivered across web platforms, luxury travel, D2C
              commerce, motion showcases, and custom software systems.
            </p>
          </div>
        </section>

        {/* TOP FEATURED PROJECT: SK TOUR & TRAVEL */}
        <section className="my-12 rounded-[18px] bg-[#a83e16] p-4 sm:p-8">
          <div className="rounded-[14px] bg-white p-4 shadow-[0_24px_60px_rgba(0,0,0,0.22)] sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="editorial-eyebrow block">
                  #1 Featured Live Project · Lucknow, India
                </span>
                <h2 className="font-display mt-1 text-2xl font-medium tracking-[-0.04em] text-[#121211] sm:text-3xl">
                  SK Tour &amp; Travel — Luxury Travel &amp; Booking Platform
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden rounded-full border border-[#e5e3de] bg-[#f7f6f3] p-0.5 sm:inline-flex">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('desktop')}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      previewDevice === 'desktop'
                        ? 'bg-[#121211] text-white'
                        : 'text-[#6a6965] hover:text-[#121211]'
                    }`}
                  >
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('mobile')}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      previewDevice === 'mobile'
                        ? 'bg-[#121211] text-white'
                        : 'text-[#6a6965] hover:text-[#121211]'
                    }`}
                  >
                    Mobile
                  </button>
                </div>

                <a
                  href={skTourLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-pill-black group"
                >
                  <span>Visit Live Site</span>
                  <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div
                className={`overflow-hidden text-[#171717] shadow-sm transition-all duration-300 ${
                  previewDevice === 'mobile'
                    ? 'my-2 max-h-[460px] w-full max-w-[360px] overflow-y-auto rounded-[24px] border-4 border-[#171717] bg-[#fcf8f3]'
                    : 'w-full rounded-[12px] border border-[#dcd9d3] bg-[#fcf8f3]'
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#efe7dc] bg-[#fcf8f3] px-4 py-3 sm:px-6">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/images/sk-tour/sk-mark.png"
                      alt="SK Tour & Travel"
                      className="h-8 w-auto object-contain"
                    />
                    <div className="hidden sm:block">
                      <span className="block font-display text-sm font-bold tracking-tight text-[#171717]">
                        SK Tour &amp; Travel
                      </span>
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#7a7167]">
                        Explore More · Travel Better
                      </span>
                    </div>
                  </div>
                  <a
                    href={skTourLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#f36a21] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#d95814]"
                  >
                    Book a Cab →
                  </a>
                </div>

                <div
                  className={`grid gap-6 p-5 sm:p-8 ${
                    previewDevice === 'mobile'
                      ? 'grid-cols-1'
                      : 'lg:grid-cols-[0.95fr_1.05fr] lg:items-center'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d96b27]">
                      Lucknow&apos;s Trusted Travel Partner
                    </span>
                    <h3
                      className={`font-display mt-3 font-bold leading-[1.02] tracking-[-0.04em] text-[#171717] ${
                        previewDevice === 'mobile'
                          ? 'text-3xl'
                          : 'text-3xl sm:text-5xl'
                      }`}
                    >
                      Discover{' '}
                      <span className="italic text-[#f36a21]">Lucknow,</span>
                      <br />
                      Travel Beyond.
                    </h3>
                    <p className="mt-3.5 max-w-md text-xs leading-relaxed text-[#5b534b] sm:text-sm">
                      Every journey deserves comfort. Explore Lucknow and beyond
                      with trusted drivers, comfortable vehicles and transparent
                      fares.
                    </p>
                  </div>

                  <div className="relative pb-4 sm:pb-8">
                    <div className="overflow-hidden rounded-[16px] shadow-[0_18px_40px_rgba(0,0,0,0.14)]">
                      <img
                        src="/images/sk-tour/hero-bara-imambara.webp"
                        alt="Bara Imambara golden-hour architecture in Lucknow"
                        className="aspect-[16/10] w-full object-cover object-center"
                      />
                    </div>
                    <div
                      className={`overflow-hidden rounded-[14px] border-2 border-white shadow-[0_14px_30px_rgba(0,0,0,0.2)] ${
                        previewDevice === 'mobile'
                          ? 'mt-3 w-full'
                          : 'mt-3 w-[72%] sm:absolute sm:bottom-0 sm:left-4 sm:mt-0 sm:w-[52%]'
                      }`}
                    >
                      <img
                        src="/images/sk-tour/hero-lucknow-bright.webp"
                        alt="Luxury white sedan in front of Rumi Darwaza, Lucknow"
                        className="aspect-[16/10] w-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`grid gap-3 border-t border-[#efe7dc] bg-white/70 px-5 py-4 sm:px-8 ${
                    previewDevice === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
                  }`}
                >
                  {[
                    {
                      img: '/images/sk-tour/innova-crysta.webp',
                      title: 'Innova Crysta · Official Fleet',
                      sub: 'Clean cabs & verified drivers',
                    },
                    {
                      img: '/images/sk-tour/ayodhya.webp',
                      title: 'Ayodhya Ram Mandir',
                      sub: 'Same Day Return (12–14 Hrs)',
                    },
                    {
                      img: '/images/sk-tour/varanasi.webp',
                      title: 'Varanasi Kashi Vishwanath',
                      sub: '2 Days / 1 Night Spiritual Tour',
                    },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="flex items-center gap-3 rounded-[10px] border border-[#efe7dc] bg-white p-2.5"
                    >
                      <img
                        src={card.img}
                        alt={card.title}
                        className="h-12 w-16 shrink-0 rounded-[7px] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#171717]">
                          {card.title}
                        </p>
                        <p className="truncate text-[10px] text-[#6a6965]">
                          {card.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MOTION REELS & INTERACTIVE BRAND SHOWCASES */}
        <section className="py-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="editorial-eyebrow block">
                Motion Reels · Interactive Showcases
              </span>
              <h2 className="font-display mt-2 text-[clamp(30px,4vw,52px)] font-medium leading-[0.98] tracking-[-0.06em]">
                BRANDS IN MOTION
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#484744]">
              Real product reels and launch visuals built at the studio. Click
              play on any project card to watch the full motion reel.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {motionReelProjects.map((item) => {
              const isPlaying = activeReelId === item.id;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#e5e3de] bg-white p-4 transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1"
                >
                  <div>
                    <div className="relative overflow-hidden rounded-[12px] bg-[#121211]">
                      {isPlaying ? (
                        <video
                          src={item.video}
                          poster={item.poster}
                          controls
                          autoPlay
                          playsInline
                          className="aspect-[16/10] w-full object-cover"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveReelId(item.id);
                            trackEvent('Motion Reel Played', { project: item.title });
                          }}
                          className="group relative block w-full text-left"
                          aria-label={`Play ${item.title} motion reel`}
                        >
                          <img
                            src={item.poster}
                            alt={item.title}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#f36a21] px-4 py-2 text-xs font-bold text-white shadow-lg">
                              ▶ Play Reel
                            </span>
                          </div>
                        </button>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f36a21]">
                        {item.category}
                      </span>
                      {isPlaying && (
                        <button
                          type="button"
                          onClick={() => setActiveReelId(null)}
                          className="text-[11px] font-bold text-[#6a6965] hover:text-[#121211]"
                        >
                          Show Cover
                        </button>
                      )}
                    </div>

                    <h3 className="font-display mt-1.5 text-2xl font-medium tracking-[-0.03em] text-[#121211]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#484744]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#e5e3de] pt-4">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#121211]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* D2C Case Study Spotlight */}
        <section className="my-12 rounded-[16px] border border-[#dcd9d3] bg-white p-6 md:p-8">
          <span className="editorial-eyebrow block">Case Study Spotlight</span>
          <h2 className="font-display mt-2 text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.02] tracking-[-0.05em]">
            {d2cCaseStudy.title}
          </h2>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-[12px] lg:col-span-5">
              <img
                src="/images/ld-commerce.webp"
                alt="D2C E-commerce Case Study"
                className="aspect-[4/3] w-full object-cover object-center lg:aspect-[16/12]"
              />
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="editorial-eyebrow">The Challenge</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#484744]">
                  {d2cCaseStudy.challenge}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="editorial-eyebrow">Solution Delivered</h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#484744]">
                    {d2cCaseStudy.solution.map((point) => (
                      <li key={point}>
                        <span className="mr-1.5 font-bold text-[#f36a21]">
                          ↗
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="editorial-eyebrow">Business Impact</h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#484744]">
                    {d2cCaseStudy.impact.map((point) => (
                      <li key={point}>
                        <span className="mr-1.5 font-bold text-[#f36a21]">
                          ↗
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eceae4] pt-4">
                <div className="flex flex-wrap gap-2">
                  {d2cCaseStudy.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#dcd9d3] bg-[#f7f6f3] px-3 py-1 text-xs font-semibold text-[#121211]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <Link href="/contact" className="editorial-pill-black group">
                  <span>Book a 15-min Call</span>
                  <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Client Archive · MORE DEPLOYMENTS (Horizontal Expanding Strip) */}
        <section className="py-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="editorial-eyebrow block">Client Archive</span>
              <h2 className="font-display mt-2 text-[clamp(30px,4vw,52px)] font-medium leading-[0.98] tracking-[-0.06em]">
                MORE DEPLOYMENTS
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6a6965]">
              Hover any project to expand ↗
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col gap-4 lg:flex-row">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex-1 animate-pulse rounded-[14px] border border-[#e2dfda] bg-[#f1f0ed] p-5"
                >
                  <div className="h-44 w-full rounded-[10px] bg-[#e5e3de]" />
                  <div className="mt-4 h-5 w-2/3 rounded-md bg-[#e5e3de]" />
                  <div className="mt-2 h-3.5 w-full rounded-md bg-[#e5e3de]" />
                  <div className="mt-4 flex gap-2 border-t border-[#e2dfda] pt-3">
                    <div className="h-5 w-16 rounded-full bg-white" />
                    <div className="h-5 w-16 rounded-full bg-white" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:overflow-x-auto lg:pb-2">
              {(projects.length > 0
                ? projects
                : motionReelProjects.slice(0, 4).map((m) => ({
                    _id: m.id,
                    title: m.title,
                    description: m.description,
                    techStack: m.techStack,
                    image: m.poster,
                    liveUrl: undefined,
                  }))
              ).map((project, idx) => (
                <article
                  key={project._id}
                  className="group relative flex min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[14px] border border-[#e5e3de] bg-white p-5 transition-all duration-500 ease-out lg:min-w-[260px] lg:hover:flex-[1.65] lg:hover:border-[#121211] lg:hover:shadow-[0_18px_45px_rgba(18,18,17,0.08)]"
                >
                  <div>
                    <div className="relative overflow-hidden rounded-[10px] bg-[#e5e3de]">
                      <img
                        src={getProjectImage(project.title, project.image, idx)}
                        alt={project.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                      />
                      <span className="editorial-arrow absolute right-3 top-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-xl font-medium tracking-[-0.03em] text-[#121211]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#484744] transition-all duration-300 lg:group-hover:line-clamp-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2dfda] pt-3">
                    {project.techStack?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#121211] transition-colors group-hover:bg-[#f1f0ed]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#f36a21] hover:underline"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
