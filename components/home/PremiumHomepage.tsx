'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import axios from 'axios';
import SiteHeader from '../SiteHeader';
import Footer from '../Footer';
import { API_BASE_URL, extractApiError } from '../../lib/api';
import { trackEvent } from '../VercelTelemetry';

type Project = {
  _id: string;
  title: string;
  description: string;
  techStack: string[];
  image?: string;
  liveUrl?: string;
  featured?: boolean;
};

const serviceCards = [
  {
    num: 'Service 01',
    title: 'Build a Brand\nWebsite',
    description:
      'Responsive business websites and SaaS landing pages engineered for clarity and conversion.',
    subCount: '03 SUB SERVICES',
  },
  {
    num: 'Service 02',
    title: 'Launch Your\nProduct App',
    description:
      'Custom web apps, dashboards, and mobile experiences built around real team workflows.',
    subCount: '03 SUB SERVICES',
  },
  {
    num: 'Service 03',
    title: 'Design Systems\nThat Work',
    image: '/images/ld-fashion.webp',
    alt: 'Editorial fashion and creative direction',
    subCount: '03 SUB SERVICES',
  },
  {
    num: 'Service 04',
    title: 'Scale Your\nOrganic Growth',
    description:
      'Technical SEO foundations, Core Web Vitals optimization, and ongoing engineering support.',
    subCount: '03 SUB SERVICES',
  },
];

const showcaseTopRow = [
  {
    title: 'Editorial Web & Portfolio Systems',
    desc: 'Bold typography, asymmetrical grids, and unmistakable brand presence.',
    image: '/images/work/work-editorial-web.jpg',
    alt: 'Editorial agency portfolio layout on matte-black laptop over travertine stone',
  },
  {
    title: 'Landing Page Optimization',
    desc: 'Conversion-focused structure, messaging hierarchy, and fast load times.',
    image: '/images/work/work-landing-opt.jpg',
    alt: 'High-converting SaaS landing page on tablet over concrete plinth',
  },
  {
    title: 'Luxury D2C & Commerce',
    desc: 'High-converting product storefronts engineered for speed and clarity.',
    image: '/images/work/work-luxury-d2c.jpg',
    alt: 'Luxury D2C storefront on smartphone over warm linen and terracotta',
  },
];

const techCapabilities = [
  'Strategy',
  'UI/UX Design',
  'Next.js',
  'TypeScript',
  'Node.js',
  'SEO',
  'Maintenance',
];

export default function PremiumHomepage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: '',
    details: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    'Share your project details — we typically respond within 24 hours.'
  );

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/projects`)
      .then((res) => {
        const list = (res.data?.projects || []).filter(
          (p: Project) => p.featured
        );
        if (list.length > 0) {
          setProjects(list.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  const handleEnquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage('Sending your project brief...');

    try {
      await axios.post(`${API_BASE_URL}/api/clients/submit`, {
        name: formState.name.trim(),
        email: formState.email.trim(),
        phone: '',
        requirement: `[${formState.service}] ${formState.details.trim()}`,
      });
      trackEvent('Project Brief Submitted', {
        service: formState.service || 'unspecified',
        source: 'homepage',
      });
      setStatusMessage(
        'Enquiry received! Our studio team will get back to you within 24 hours.'
      );
      setFormState({ name: '', email: '', service: '', details: '' });
    } catch (err) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      if (status && status >= 400 && status < 500) {
        setStatusMessage(extractApiError(err, 'Please check your form details and try again.'));
      } else {
        setStatusMessage(
          'Direct API unavailable — opening your email client or use admin@gen-ji.me.'
        );
        const subject = `Project enquiry: ${formState.service}`;
        const body = `Name: ${formState.name}\nEmail: ${formState.email}\nService: ${formState.service}\n\n${formState.details}`;
        window.location.href = `mailto:admin@gen-ji.me?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
      }
    } finally {
      setSubmitting(false);
    }
  };

  const skTourLiveUrl = 'https://sk-tour-and-travel.vercel.app/';

  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      {/* HERO — Reference-Accurate Editorial Layered Composition */}
      <section
        id="home"
        className="hero-editorial-canvas relative overflow-hidden pt-10 pb-12 md:pt-14 md:pb-16"
      >
        {/* Thin Orange Curved Decorative Outlines in Opposite Corners (z-0) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 220"
          className="pointer-events-none absolute -left-8 -top-8 z-0 h-40 w-48 opacity-85 sm:h-52 sm:w-64"
          fill="none"
        >
          <path
            d="M 240 -10 C 210 110, 110 185, -10 195"
            stroke="#F47721"
            strokeWidth="1.5"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 260 220"
          className="pointer-events-none absolute -bottom-8 -right-8 z-0 h-40 w-48 opacity-85 sm:h-52 sm:w-64"
          fill="none"
        >
          <path
            d="M 20 230 C 45 105, 145 30, 270 20"
            stroke="#F47721"
            strokeWidth="1.5"
          />
        </svg>

        <div className="editorial-wrap relative">
          {/* Layered Stage: Independent Background Typography (z-1) + Foreground Portrait (z-2) */}
          <div className="relative mx-auto flex min-h-[440px] items-center justify-center py-8 sm:min-h-[500px] md:min-h-[560px] md:py-10">
            {/* HeroTypography: 3 independently positioned display words (z-index: 1, no synthetic bold on Anton) */}
            <h1
              className="font-condensed pointer-events-none absolute inset-0 z-[1] select-none uppercase"
              aria-label="Creative Digital Studio"
            >
              {/* CreativeText — Upper-left, trailing letters tucking slightly behind portrait/head */}
              <span
                className="absolute left-[2%] top-[6%] block -rotate-2 text-[clamp(52px,8vw,128px)] leading-[0.86] tracking-[-0.03em] sm:left-[9%] md:left-[11%] md:top-[12%]"
                style={{
                  color: 'var(--hero-creative)',
                  opacity: 0.9,
                  textShadow: '0 8px 24px rgba(18, 18, 17, 0.12)',
                }}
              >
                CREATIVE
              </span>

              {/* DigitalText — Below CREATIVE, trailing letter tucking slightly behind upper head/hair */}
              <span
                className="absolute left-[4%] top-[24%] block text-[clamp(52px,8vw,128px)] leading-[0.86] tracking-[-0.03em] sm:left-[11%] sm:top-[26%] md:left-[13%] md:top-[33%]"
                style={{
                  color: 'var(--hero-digital)',
                  opacity: 0.9,
                  textShadow: '0 8px 24px rgba(244, 119, 33, 0.18)',
                }}
              >
                DIGITAL
              </span>

              {/* StudioText — Right side of the central portrait, tilted & shaded grey-to-peach matching CREATIVE + DIGITAL */}
              <span
                className="absolute right-[1%] top-[62%] block -rotate-2 text-right text-[clamp(52px,8vw,128px)] leading-[0.86] tracking-[-0.03em] sm:right-[8%] sm:top-[48%] md:right-[11%] md:top-[36%]"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, var(--hero-creative) 0%, var(--hero-digital) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  opacity: 0.9,
                  filter: 'drop-shadow(0 8px 20px rgba(18, 18, 17, 0.08))',
                }}
              >
                STUDIO
              </span>
            </h1>

            {/* HeroPortrait (z-index: 2, 3D breakout effect: head & hair emerge above the rounded frame) */}
            <div className="relative z-[2] mx-auto aspect-[3/4] w-[76%] max-w-[300px] sm:w-full sm:max-w-[350px] md:max-w-[400px] lg:max-w-[420px]">
              {/* Layer 1: Vertical Rounded Frame starting below the head (34% from top) */}
              <div className="absolute inset-x-0 bottom-0 top-[34%] overflow-hidden rounded-[26px] border-2 border-white bg-[#e7e2dc] shadow-[0_20px_45px_rgba(18,18,17,0.12)]">
                <img
                  src="/images/founder-hero.jpg"
                  alt="Dhiraj Yadav — Gen-Ji Digital Studio Founder"
                  fetchPriority="high"
                  decoding="async"
                  className="pointer-events-none absolute left-0 w-full max-w-none object-cover object-top"
                  style={{ top: '-51.515%', height: '151.515%' }}
                />
              </div>

              {/* Layer 2: Seamless Transparent Head & Hair Cutout breaking out above the top frame border */}
              <img
                src="/images/founder-hero-head.png"
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                className="pointer-events-none absolute inset-0 z-[2] h-full w-full object-cover object-top"
              />
            </div>

            {/* HeroDescription — Left Supporting Copy (Desktop) */}
            <div className="font-supporting z-[3] hidden md:block md:absolute md:bottom-10 md:left-[2%]">
              <p className="max-w-[240px] text-[19px] leading-[1.38] tracking-tight text-[#171717]">
                <span className="block font-medium">WE TURN IDEAS INTO</span>
                <span className="block font-extrabold">RELIABLE DIGITAL</span>
                <span className="block font-extrabold">PRODUCTS.</span>
              </p>
              <span className="mt-3.5 block h-[2px] w-14 bg-[#F47721]" />
            </div>

            {/* HeroActions — Right Vertical CTA Stack (Desktop) */}
            <div className="font-supporting z-[3] hidden md:flex md:flex-col md:items-end md:gap-3 md:absolute md:bottom-12 md:right-[2%]">
              <Link
                href="/contact"
                onClick={() => trackEvent('Hero Start Project Click', { device: 'desktop' })}
                className="editorial-pill-black group px-6 py-3 text-[13px]"
              >
                <span>Start Project</span>
                <span className="editorial-arrow !bg-[#F47721] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
              <Link
                href="/projects"
                className="editorial-pill border-[#DEDAD5] px-6 py-3 text-[13px] text-[#171717]"
              >
                View Our Work
              </Link>
            </div>
          </div>

          {/* Mobile / Tablet Supporting Copy & CTAs */}
          <div className="font-supporting relative z-[3] mt-6 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end md:hidden">
            <div>
              <p className="max-w-[250px] text-[18px] leading-[1.38] tracking-tight text-[#171717]">
                <span className="block font-medium">WE TURN IDEAS INTO</span>
                <span className="block font-extrabold">RELIABLE DIGITAL</span>
                <span className="block font-extrabold">PRODUCTS.</span>
              </p>
              <span className="mt-3 block h-[2px] w-14 bg-[#F47721]" />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link href="/contact" className="editorial-pill-black group">
                <span>Start Project</span>
                <span className="editorial-arrow !bg-[#F47721] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
              <Link href="/projects" className="editorial-pill border-[#DEDAD5]">
                View Our Work
              </Link>
            </div>
          </div>

          {/* Bottom 3-Card Strip (cleanly spaced below hero portrait, no overlap) */}
          <div className="relative z-[3] mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 md:mt-10 md:grid-cols-[1.35fr_1fr_1fr] md:items-stretch md:gap-4">
            <Link
              href="/services"
              className="group relative flex h-[112px] items-center gap-4 overflow-hidden rounded-[16px] border border-[#dcd9d3] bg-[#121211] p-3 text-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
            >
              <img
                src="/images/ld-code.webp"
                alt="Software development workspace"
                className="h-full w-24 shrink-0 rounded-[10px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#f36a21]">
                  50+ Projects Delivered
                </span>
                <strong className="mt-1 block text-sm font-bold leading-snug text-white">
                  Web &amp; App Development
                </strong>
              </div>
              <span className="editorial-arrow shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>

            <Link
              href="/designs"
              className="group relative h-[112px] overflow-hidden rounded-[16px] shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
            >
              <img
                src="/images/ld-wireframe.webp"
                alt="UI/UX wireframes and interface architecture"
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.72) 100%)',
                }}
              />
              <strong className="absolute bottom-3 left-3.5 z-10 text-xs font-bold leading-tight text-white sm:text-sm">
                UI/UX Design
              </strong>
              <span className="editorial-arrow absolute bottom-2.5 right-3 z-10 !h-6 !w-6 !text-[10px]">
                ↗
              </span>
            </Link>

            <Link
              href="/services"
              className="group relative h-[112px] overflow-hidden rounded-[16px] shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
            >
              <img
                src="/images/ld-workstation.webp"
                alt="SEO, analytics, and performance engineering"
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.72) 100%)',
                }}
              />
              <strong className="absolute bottom-3 left-3.5 z-10 text-xs font-bold leading-tight text-white sm:text-sm">
                SEO &amp; Growth
              </strong>
              <span className="editorial-arrow absolute bottom-2.5 right-3 z-10 !h-6 !w-6 !text-[10px]">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>

      <main className="editorial-wrap pb-10">
        {/* TRUSTED BY TEAMS AT SCALE — Asymmetric Staggered Grid */}
        <section id="about" className="py-16 md:py-24">
          <div className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#6a6965]">
            <span>/ Trust &amp; Legitimacy</span>
            <span>Gen-Ji Digital Studio · Lucknow</span>
          </div>

          <div className="mb-12 grid items-end gap-6 md:grid-cols-2 md:gap-10">
            <h2 className="font-display text-[clamp(34px,4.6vw,68px)] font-medium leading-[0.98] tracking-[-0.065em]">
              TRUSTED BY
              <br />
              <span className="text-[#f36a21]">↗</span> TEAMS AT SCALE
            </h2>
            <p className="max-w-[460px] text-[15px] leading-[1.55] text-[#484744] md:ml-auto md:text-base">
              From fast-growing startups to established enterprises, we partner
              with teams that demand performance, not just visuals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {/* Col 1: Compact top-titled card + Start Project CTA */}
            <article className="flex flex-col justify-between">
              <div>
                <div className="mb-3 flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-bold uppercase tracking-tight text-[#121211]">
                    Startups &amp; Tech
                    <br />
                    Companies
                  </h3>
                  <span className="editorial-arrow !bg-white !text-[#f36a21] border border-[#e2dfda]">
                    ↗
                  </span>
                </div>
                <div className="overflow-hidden rounded-[16px]">
                  <img
                    src="/images/ld-office.webp"
                    loading="lazy"
                    alt="Contemporary collaborative tech office"
                    className="aspect-[4/3] w-full object-cover object-center lg:aspect-square"
                  />
                </div>
              </div>
              <Link
                href="/contact"
                className="editorial-pill-black group mt-5 w-max"
              >
                <span>Start Project</span>
                <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </article>

            {/* Col 2: Tall E-Commerce Card */}
            <article className="group">
              <div className="overflow-hidden rounded-[16px]">
                <img
                  src="/images/ld-commerce.webp"
                  loading="lazy"
                  alt="E-commerce shopping experience on phone"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 group-hover:scale-105 lg:aspect-[3/3.8]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold uppercase tracking-tight">
                  E-Commerce &amp; D2C Brands
                </h3>
                <span className="editorial-arrow !bg-white !text-[#f36a21] border border-[#e2dfda]">
                  ↗
                </span>
              </div>
            </article>

            {/* Col 3: Offset Middle Card */}
            <article className="group lg:mt-10">
              <div className="overflow-hidden rounded-[16px]">
                <img
                  src="/images/ld-student.webp"
                  loading="lazy"
                  alt="Online learning workspace"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 lg:aspect-[3/3.5]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold uppercase tracking-tight">
                  Education &amp; EdTech
                </h3>
                <span className="editorial-arrow !bg-white !text-[#f36a21] border border-[#e2dfda]">
                  ↗
                </span>
              </div>
            </article>

            {/* Col 4: Corporate & Enterprise */}
            <article className="group">
              <div className="overflow-hidden rounded-[16px]">
                <img
                  src="/images/ld-building.webp"
                  loading="lazy"
                  alt="Modern corporate glass building"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 group-hover:scale-105 lg:aspect-[3/3.8]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold uppercase tracking-tight">
                  Corporate &amp; Enterprise Teams
                </h3>
                <span className="editorial-arrow !bg-white !text-[#f36a21] border border-[#e2dfda]">
                  ↗
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* DARK MONOLITH */}
        <section className="editorial-dark-band px-5 py-8 pb-12 md:px-10 md:py-10 md:pb-14">
          <div className="flex justify-end">
            <Link href="/about" className="editorial-pill group">
              <span>Explore Our Approach</span>
              <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_1.45fr]">
            {/* Left Case Card */}
            <div className="grid items-center gap-5 sm:grid-cols-[180px_1fr]">
              <img
                src="/images/ld-fashion.webp"
                loading="lazy"
                alt="Editorial fashion campaign"
                className="aspect-[4/4.4] w-full rounded-[10px] object-cover object-top"
              />
              <div>
                <h3 className="font-display text-2xl font-medium leading-[1.1] text-white md:text-[28px]">
                  Creative &amp;
                  <br />
                  Lifestyle Brands
                </h3>
                <span className="mt-4 inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#f36a21]">
                  Gen-Ji Studio
                </span>
              </div>
            </div>

            {/* Right Case Card */}
            <div className="grid items-center gap-5 sm:grid-cols-[240px_1fr]">
              <img
                src="/images/ld-team.webp"
                loading="lazy"
                alt="Creative team collaborating"
                className="aspect-[16/11] w-full rounded-[10px] object-cover object-top"
              />
              <div>
                <h3 className="font-display text-2xl font-medium leading-[1.1] text-white md:text-[28px]">
                  Startups &amp; Tech Companies
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#b6b4b0] sm:text-sm">
                  We combine considered visual craft with reliable full-stack
                  engineering to help founders launch, improve, and maintain
                  digital products.
                </p>
                <span className="mt-4 inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#f36a21]">
                  Design + Engineering
                </span>
              </div>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#2d2d2a] pt-6 text-[13px] font-semibold text-[#c4c2be]">
            {techCapabilities.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f36a21]" />
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-16 md:py-24">
          <div className="mb-10 grid items-end gap-5 md:grid-cols-2 md:gap-8">
            <h2 className="font-display text-[clamp(34px,4.6vw,68px)] font-medium leading-[0.98] tracking-[-0.065em]">
              WHAT WE HELP
              <br />
              <span className="text-[#f36a21]">↗</span> YOU ACHIEVE
            </h2>
            <div className="md:ml-auto">
              <p className="mb-4 max-w-[440px] text-[15px] leading-[1.55] text-[#484744] md:text-base">
                We don&apos;t just create visuals—we build systems that drive
                growth. Our practical approach ensures lasting impact.
              </p>
              <Link href="/services" className="editorial-pill-black group">
                <span>Start Project</span>
                <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
            {serviceCards.map((service, idx) => {
              const tiltClasses = [
                'lg:-rotate-1 lg:translate-y-0',
                'lg:rotate-1 lg:translate-y-4',
                'lg:-rotate-1 lg:-translate-y-1 border border-[#dcd9d3] bg-white',
                'lg:rotate-1 lg:translate-y-3',
              ];
              return (
                <article
                  key={service.num}
                  className={`relative flex min-h-[310px] flex-col justify-between rounded-[14px] p-5 transition-all duration-300 [@media(hover:hover)]:hover:rotate-0 [@media(hover:hover)]:hover:-translate-y-1 ${
                    idx === 2 ? '' : 'bg-[#f1f0ed]'
                  } ${tiltClasses[idx] || ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="w-max rounded-full border border-[#aaa] px-2.5 py-1 text-[11px] font-semibold text-[#121211]">
                      {service.num}
                    </span>
                    <span className="editorial-arrow">↗</span>
                  </div>

                  <div className="my-4">
                    <h3 className="font-display whitespace-pre-line text-[26px] font-medium leading-[1.04] tracking-[-0.05em]">
                      {service.title}
                    </h3>
                    {service.image ? (
                      <img
                        src={service.image}
                        loading="lazy"
                        alt={service.alt || service.title}
                        className="mt-4 aspect-[16/10] w-full rounded-[10px] object-cover object-top"
                      />
                    ) : (
                      <p className="mt-3 text-[13px] leading-[1.55] text-[#666]">
                        {service.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#e2dfda] pt-3 text-[11px] font-bold uppercase tracking-wider text-[#6a6965]">
                    <span>{service.subCount}</span>
                    <span className="text-[#f36a21]">↗</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* WORK SHOWCASE — Clean Editorial Grid Matching Site Design System */}
        <section id="work" className="py-16 md:py-24">
          <div className="mb-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#6a6965]">
            <span>/ Selected Work</span>
            <span>Live Client Platforms</span>
          </div>

          <div className="mb-10 grid items-end gap-5 md:grid-cols-2 md:gap-8">
            <h2 className="font-display text-[clamp(34px,4.6vw,68px)] font-medium leading-[0.98] tracking-[-0.065em]">
              SELECTED
              <br />
              <span className="text-[#f36a21]">↗</span> CLIENT WORK
            </h2>
            <div className="md:ml-auto">
              <p className="mb-4 max-w-[440px] text-[15px] leading-[1.55] text-[#484744] md:text-base">
                Real production websites and booking platforms built for speed,
                clarity, and measurable conversion.
              </p>
              <Link href="/projects" className="editorial-pill-black group">
                <span>All Case Studies</span>
                <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Primary Spotlight (8 cols): SK Tour & Travel */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#e2dfda] bg-white shadow-[0_20px_50px_rgba(18,18,17,0.06)] lg:col-span-8">
              {/* Browser Chrome Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e3de] bg-[#faf9f6] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#121211]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f36a21]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#dcd9d3]" />
                  <span className="ml-2 inline-flex items-center gap-2 rounded-full border border-[#e5e3de] bg-white px-3 py-1 text-[11px] font-semibold text-[#121211]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    sk-tour-and-travel.vercel.app
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden rounded-full border border-[#e5e3de] bg-white p-0.5 sm:inline-flex">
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#c8c5c0] bg-white px-3 py-1 text-[11px] font-bold text-[#121211] transition hover:border-[#121211]"
                  >
                    <span>Open Live</span>
                    <span className="text-[#f36a21]">↗</span>
                  </a>
                </div>
              </div>

              {/* Framed Real SK Tour & Travel Showcase */}
              <div className="flex flex-1 items-center justify-center bg-[#f7f6f3] p-3 sm:p-5">
                <div
                  className={`overflow-hidden text-[#171717] shadow-sm transition-all duration-300 ${
                    previewDevice === 'mobile'
                      ? 'max-h-[430px] w-full max-w-[350px] overflow-y-auto rounded-[24px] border-4 border-[#171717] bg-[#fcf8f3]'
                      : 'w-full rounded-[12px] border border-[#e5e3de] bg-[#fcf8f3]'
                  }`}
                >
                  {/* Authentic SK Tour & Travel Header */}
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

                    {previewDevice === 'desktop' && (
                      <div className="hidden items-center gap-5 text-[11px] font-semibold text-[#5b534b] md:flex">
                        <span className="text-[#f36a21]">Home</span>
                        <span>Fleet</span>
                        <span>Tours</span>
                        <span>Route</span>
                        <span>Gallery</span>
                        <span>Contact</span>
                      </div>
                    )}

                    <a
                      href={skTourLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[#f36a21] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#d95814]"
                    >
                      Book a Cab →
                    </a>
                  </div>

                  {/* Authentic SK Tour & Travel Hero */}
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
                        Every journey deserves comfort. Explore Lucknow and
                        beyond with trusted drivers, comfortable vehicles and
                        transparent fares.
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={skTourLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-[#f36a21] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#d95814]"
                        >
                          Book Your Ride →
                        </a>
                        <a
                          href={skTourLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-b border-[#171717]/30 pb-0.5 text-xs font-semibold text-[#171717] hover:border-[#f36a21] hover:text-[#f36a21]"
                        >
                          Explore Our Tours →
                        </a>
                      </div>
                    </div>

                    {/* Real Overlapping Lucknow Architectural + Sedan Photos */}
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

                  {/* Real Fleet & Destination Strip */}
                  <div
                    className={`grid gap-3 border-t border-[#efe7dc] bg-white/70 px-5 py-4 sm:px-8 ${
                      previewDevice === 'mobile'
                        ? 'grid-cols-1'
                        : 'grid-cols-3'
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

              {/* Footer inside SK Tour Card */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e3de] bg-white px-5 py-4">
                <div>
                  <span className="editorial-eyebrow block">
                    Featured Client Work · Live Platform
                  </span>
                  <strong className="font-display text-base font-medium tracking-tight text-[#121211] sm:text-lg">
                    SK Tour &amp; Travel — Luxury Travel &amp; Booking Experience
                  </strong>
                </div>
                <a
                  href={skTourLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('SK Tour Live Click', { source: 'homepage_footer' })}
                  className="editorial-pill-black group"
                >
                  <span>Visit Live Site</span>
                  <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </div>
            </div>

            {/* Right Vertical Rail (4 cols): 3 Stone Direction Cards matching Service cards */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
              {showcaseTopRow.map((item) => (
                <Link
                  key={item.title}
                  href="/projects"
                  className="group flex flex-1 flex-col justify-between rounded-[16px] bg-[#f1f0ed] p-4 transition-colors hover:bg-[#e9e7e2] sm:flex-row sm:items-center sm:gap-4 lg:flex-col lg:items-stretch xl:flex-row xl:items-center"
                >
                  <img
                    src={item.image}
                    loading="lazy"
                    alt={item.alt}
                    className="aspect-[16/10] w-full shrink-0 rounded-[10px] object-cover sm:w-36 lg:w-full xl:w-36"
                  />
                  <div className="mt-3 min-w-0 flex-1 sm:mt-0 lg:mt-3 xl:mt-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-medium leading-snug tracking-tight text-[#121211]">
                        {item.title}
                      </h3>
                      <span className="editorial-arrow !h-6 !w-6 shrink-0 !text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#484744]">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="mb-6 grid gap-6 rounded-[18px] bg-[#121211] p-6 text-white sm:p-[50px] md:grid-cols-2 md:gap-11"
        >
          <div className="flex flex-col justify-between">
            <div>
              <span className="editorial-eyebrow !text-[#bcbab6]">
                Start a conversation
              </span>
              <h2 className="font-display mt-3 text-[clamp(40px,5vw,74px)] font-medium leading-[0.98] tracking-[-0.065em] text-white">
                HAVE SOMETHING
                <br />
                IN MIND<span className="text-[#f36a21]">?</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.6] text-[#bcbab6]">
                Tell us about your website, mobile app, SEO or maintenance
                needs. We will help shape the right approach for your business.
              </p>
            </div>

            <div className="mt-8 space-y-2 text-sm text-[#bcbab6]">
              <p className="font-semibold text-white">
                Lucknow, Uttar Pradesh · India
              </p>
              <p>
                Email:{' '}
                <a
                  href="mailto:admin@gen-ji.me"
                  className="text-white underline decoration-[#f36a21] underline-offset-4 hover:text-[#f36a21]"
                >
                  admin@gen-ji.me
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href="https://wa.me/917052207833"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-[#f36a21] underline-offset-4 hover:text-[#f36a21]"
                >
                  +91 7052207833
                </a>
              </p>
              <div className="mt-4 flex flex-wrap gap-2 pt-2">
                {[
                  '24h Direct Response',
                  'Fixed-Scope Delivery',
                  'Security-Hardened Stack',
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[#383834] bg-[#1a1a18] px-3 py-1 text-[11px] font-semibold text-[#dcdad5]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleEnquirySubmit} className="grid gap-3.5">
            <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
              Your name
              <input
                name="name"
                required
                minLength={2}
                maxLength={80}
                value={formState.name}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, name: e.target.value }))
                }
                placeholder="Full name"
                className="w-full rounded-[7px] border border-[#555] bg-[#232321] p-3.5 text-sm font-normal text-white placeholder:text-[#8c8a85]"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
              Email
              <input
                name="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, email: e.target.value }))
                }
                placeholder="you@company.com"
                className="w-full rounded-[7px] border border-[#555] bg-[#232321] p-3.5 text-sm font-normal text-white placeholder:text-[#8c8a85]"
              />
            </label>

            <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
              What do you need?
              <select
                name="service"
                required
                value={formState.service}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, service: e.target.value }))
                }
                className="w-full rounded-[7px] border border-[#555] bg-[#232321] p-3.5 text-sm font-normal text-white"
              >
                <option value="">Choose a service</option>
                <option value="Website Development">Website Development</option>
                <option value="App Development">App Development</option>
                <option value="SEO">SEO</option>
                <option value="Website Maintenance">Website Maintenance</option>
                <option value="Custom Software">Custom Software</option>
                <option value="UI/UX Design">UI/UX Design</option>
              </select>
            </label>

            <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
              Project details
              <textarea
                name="details"
                required
                minLength={10}
                value={formState.details}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, details: e.target.value }))
                }
                placeholder="Tell us about your idea..."
                className="min-h-[100px] w-full rounded-[7px] border border-[#555] bg-[#232321] p-3.5 text-sm font-normal text-white placeholder:text-[#8c8a85]"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 flex items-center justify-between rounded-full bg-[#f36a21] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#d95814] disabled:opacity-60"
            >
              <span>{submitting ? 'Sending Brief...' : 'Send Project Brief'}</span>
              <span>↗</span>
            </button>

            <div className="text-[13px] text-[#ddd]" aria-live="polite">
              {statusMessage}
            </div>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}
