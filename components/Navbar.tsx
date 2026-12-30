'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { MdMenu, MdClose } from 'react-icons/md';

const navItems = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/blog' },
  { label: 'Designs', href: '/designs' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="w-full" aria-label="Primary Navigation">
      <div className="flex h-[74px] items-center justify-between gap-5">
        <Link
          href="/"
          className="font-display text-[22px] font-extrabold tracking-[-0.05em] text-[#121211]"
        >
          Gen-Ji<span className="text-[#f36a21]">.dev</span>
        </Link>

        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13px] font-bold transition-colors ${
                    active ? 'text-[#f36a21]' : 'text-[#121211] hover:text-[#f36a21]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/contact"
            className="editorial-pill-black group hidden sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </Link>

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c8c5c0] bg-white text-[#121211] md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <MdClose size={20} /> : <MdMenu size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mb-4 rounded-2xl border border-[#dcd9d3] bg-[#f7f6f3] p-4 md:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`rounded-xl px-3 py-2.5 text-sm font-bold ${
                pathname === '/' ? 'bg-[#111111] text-white' : 'text-[#121211] hover:bg-white'
              }`}
            >
              Home
            </Link>
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-bold ${
                    active ? 'bg-[#111111] text-white' : 'text-[#121211] hover:bg-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 editorial-pill-black justify-between"
            >
              <span>Let&apos;s Talk</span>
              <span className="editorial-arrow">↗</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
