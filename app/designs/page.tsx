import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';
import { DesignCard } from '../../src/components/DesignCard';
import { getAllDesigns, getDesignsByCategory } from '../../src/data/designs';

export const metadata = {
  title: 'Design Templates | Gen-Ji Digital Studio',
  description:
    'Browse and select from our collection of professional design templates. Explore modern, responsive designs for your next project.',
  keywords: [
    'design templates',
    'web design',
    'UI templates',
    'responsive designs',
    'professional templates',
  ],
  openGraph: {
    title: 'Design Templates - Gen-Ji Digital Studio',
    description: 'Browse our collection of professional design templates.',
    url: 'https://www.gen-ji.me/designs',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.gen-ji.me/designs',
  },
};

export default function DesignsPage() {
  const allDesigns = getAllDesigns();
  const categories = Array.from(new Set(allDesigns.map((d) => d.category)));

  return (
    <div className="min-h-screen bg-white text-[#121211]">
      <SiteHeader />

      <main className="editorial-wrap pb-16">
        <PageHero
          eyebrow="Design Gallery"
          title="PROFESSIONAL DESIGN TEMPLATES"
          description="Explore our collection of modern, responsive design directions. Preview any layout and submit your request to get started."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Designs' },
          ]}
        />

        <section className="py-10">
          <div className="mb-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <span className="editorial-eyebrow block">Complete Collection</span>
                <h2 className="font-display mt-1 text-3xl font-medium tracking-[-0.04em]">
                  ALL TEMPLATES
                </h2>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6a6965]">
                {allDesigns.length} designs available
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {allDesigns.map((design) => (
                <DesignCard key={design.id} design={design} />
              ))}
            </div>
          </div>

          {categories.map((category) => {
            const categoryDesigns = getDesignsByCategory(category);
            if (categoryDesigns.length === 0) return null;

            return (
              <div key={category} className="mb-14">
                <div className="mb-6 flex items-end justify-between gap-4 border-t border-[#e2dfda] pt-8">
                  <h2 className="font-display text-2xl font-medium tracking-[-0.03em]">
                    {category}
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6a6965]">
                    {categoryDesigns.length} design
                    {categoryDesigns.length !== 1 ? 's' : ''}
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {categoryDesigns.map((design) => (
                    <DesignCard key={design.id} design={design} />
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </main>

      <Footer />
    </div>
  );
}
