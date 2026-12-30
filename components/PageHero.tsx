'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
};

export default function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-dot-grid pt-10 pb-8 md:pt-14 md:pb-12">
      <div className="editorial-wrap">
        <motion.div
          className="border-b border-[#e5e3de] pb-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6a6965]"
          >
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <div key={item.label} className="flex items-center gap-2">
                  {item.href && !isLast ? (
                    <Link href={item.href} className="hover:text-[#f36a21] transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className={isLast ? 'text-[#121211] font-bold' : ''}>
                      {item.label}
                    </span>
                  )}
                  {!isLast && <span className="text-[#c8c5c0]">/</span>}
                </div>
              );
            })}
          </nav>

          <span className="editorial-eyebrow block">{eyebrow}</span>
          <h1 className="font-display mt-3 max-w-4xl text-[clamp(36px,5.2vw,72px)] font-medium leading-[0.96] tracking-[-0.06em] text-[#121211]">
            <span className="mr-2 text-[#f36a21]">↗</span>
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#484744] md:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
