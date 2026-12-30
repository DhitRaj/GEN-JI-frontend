'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '../../components/Footer';
import SiteHeader from '../../components/SiteHeader';
import { blogPosts as blogPostData } from '../../lib/blogPosts';

const blogImages = [
  '/images/blog/blog-website-cost.jpg',
  '/images/blog/blog-tech-stack.jpg',
  '/images/ld-wireframe.webp',
  '/images/ld-code.webp',
  '/images/ld-workstation.webp',
  '/images/ld-office.webp',
];

const blogPosts = blogPostData.map((post, index) => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  category: post.category,
  readTime: post.readTime,
  date: new Date(post.publishedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  featured: index < 2,
  image: blogImages[index % blogImages.length],
}));

export default function BlogPageClient() {
  const featured = blogPosts.filter((p) => p.featured);
  const rest = blogPosts.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        {/* Hero — Clean Dot-Grid (no boxy bg) */}
        <section className="bg-dot-grid border-b border-[#e5e3de] pb-12 pt-4 md:pb-14">
          <span className="editorial-eyebrow block">Studio Journal &amp; Guides</span>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <h1 className="font-display text-[clamp(38px,6vw,84px)] font-medium leading-[0.95] tracking-[-0.065em]">
              INSIGHTS &amp;
              <br />
              <span className="text-[#f36a21]">↗</span> ENGINEERING
            </h1>
            <p className="text-base leading-relaxed text-[#484744] md:text-lg">
              Practical playbooks on web architecture, conversion design, Core
              Web Vitals, and shipping reliable software.
            </p>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-14">
          <span className="editorial-eyebrow block">Editor&apos;s Picks</span>
          <h2 className="font-display mt-2 mb-8 text-[clamp(30px,4vw,52px)] font-medium leading-[0.98] tracking-[-0.06em]">
            FEATURED ARTICLES
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((post) => (
              <motion.article
                key={post.slug}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#dcd9d3] bg-white p-5"
              >
                <div>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="aspect-[16/10] w-full rounded-[12px] object-cover object-center"
                  />
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f36a21]">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-medium leading-tight tracking-[-0.03em]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#484744]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#eceae4] pt-4">
                  <span className="text-xs font-medium text-[#6a6965]">
                    {post.date}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="editorial-pill-black group"
                  >
                    <span>Read Article</span>
                    <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Latest Articles */}
        {rest.length > 0 && (
          <section className="pb-14">
            <span className="editorial-eyebrow block">More Reading</span>
            <h2 className="font-display mt-2 mb-8 text-[clamp(28px,3.8vw,48px)] font-medium leading-[0.98] tracking-[-0.05em]">
              LATEST ARTICLES
            </h2>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <motion.article
                  key={post.slug}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-[14px] border border-[#e5e3de] bg-white p-6"
                >
                  <div>
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="mb-4 aspect-[16/10] w-full rounded-[10px] object-cover object-center"
                    />
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f36a21]">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-medium tracking-[-0.03em]">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-[#484744]">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between pt-3">
                    <span className="text-xs text-[#6a6965]">{post.date}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-bold text-[#121211] hover:text-[#f36a21]"
                    >
                      Read ↗
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="editorial-dark-band px-6 py-10 pb-14 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="editorial-eyebrow !text-[#b6b4b0]">
                Start a conversation
              </span>
              <h2 className="font-display mt-2 text-[clamp(28px,3.8vw,48px)] font-medium leading-[0.98] tracking-[-0.05em]">
                READY TO BUILD YOUR PROJECT?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="editorial-pill group">
                <span>Get Free Consultation</span>
                <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center rounded-full border border-[#444] px-5 py-2.5 text-xs font-bold text-white hover:border-white"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
