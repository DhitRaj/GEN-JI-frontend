import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import { blogPosts, getBlogPostBySlug } from '../../../lib/blogPosts';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

const siteUrl = 'https://www.gen-ji.me';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Article Not Found',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `${siteUrl}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [{ url: '/images/ld-code.webp', width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: ['/images/ld-code.webp'],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'Gen-Ji Digital Studio',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Gen-Ji Digital Studio',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    inLanguage: 'en-IN',
  };

  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <SiteHeader />

      <main className="editorial-wrap pt-8 pb-16">
        <article className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="editorial-pill mb-6 inline-flex"
          >
            <span>← Back to Insights</span>
          </Link>

          <header className="border-b border-[#e5e3de] pb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f36a21]">
              {post.category} · {post.readTime}
            </p>
            <h1 className="font-display mt-3 text-[clamp(30px,4.5vw,56px)] font-medium leading-[1.02] tracking-[-0.05em] text-[#121211]">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#484744] md:text-lg">
              {post.excerpt}
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#6a6965]">
              Published on {new Date(post.publishedAt).toLocaleDateString('en-IN')}
            </p>
          </header>

          <div className="mt-8 space-y-6">
            {post.sections.map((section) => (
              <section
                key={section.heading}
                className="rounded-[14px] border border-[#dcd9d3] bg-white p-6 md:p-8"
              >
                <h2 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#121211]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#484744]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <section className="editorial-dark-band mt-10 px-6 py-8 pb-12 md:px-10">
            <span className="editorial-eyebrow !text-[#f36a21]">Next Step</span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.04em] text-white">
              Need help implementing this?
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#bcbab6]">
              Gen-Ji can help you plan, design, and ship production-ready web
              products faster.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="editorial-pill group">
                <span>Get a Free Consultation</span>
                <span className="editorial-arrow group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-[#444] px-5 py-2.5 text-xs font-bold text-white hover:border-white"
              >
                View Services
              </Link>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
