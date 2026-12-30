'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/genji-studio', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/company/genji-studio', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com/genji_studio', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e2dfda] bg-white pt-14 pb-10 text-[#121211]">
      <div className="editorial-wrap">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-2xl font-extrabold tracking-[-0.05em] text-[#121211]"
            >
              Gen-Ji<span className="text-[#f36a21]">.dev</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6a6965]">
              Independent digital studio in Lucknow, India. We design and engineer websites, apps,
              custom software, and SEO systems built to perform.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c8c5c0] text-[#121211] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  <item.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="editorial-eyebrow">Studio</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li><Link href="/about" className="hover:text-[#f36a21] transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-[#f36a21] transition-colors">Services</Link></li>
              <li><Link href="/projects" className="hover:text-[#f36a21] transition-colors">Work</Link></li>
              <li><Link href="/blog" className="hover:text-[#f36a21] transition-colors">Insights</Link></li>
              <li><Link href="/contact" className="hover:text-[#f36a21] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="editorial-eyebrow">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li><Link href="/designs" className="hover:text-[#f36a21] transition-colors">Design Gallery</Link></li>
              <li><Link href="/features" className="hover:text-[#f36a21] transition-colors">Capabilities</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#f36a21] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#f36a21] transition-colors">Terms</Link></li>
              <li><Link href="/refund-policy" className="hover:text-[#f36a21] transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="editorial-eyebrow">Start a project</p>
            <p className="mt-4 font-display text-xl font-medium tracking-[-0.03em] text-[#121211]">
              Have something in mind? Let&apos;s build it right.
            </p>
            <Link href="/contact" className="editorial-pill-black group mt-5">
              <span>Start Project</span>
              <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#e2dfda] pt-6 text-xs text-[#6a6965] sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} Gen-Ji.dev · Independent Digital Studio</span>
          <span>Lucknow, Uttar Pradesh · India</span>
        </div>
      </div>
    </footer>
  );
}
