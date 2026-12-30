'use client';

import Link from 'next/link';
import { Design } from '../../src/types/design';
import { designService } from '../../src/lib/designService';

interface DesignCardProps {
  design: Design;
}

export const DesignCard = ({ design }: DesignCardProps) => {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#e5e3de] bg-white p-4 transition-all duration-200 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[#121211]">
      <div>
        {/* Preview Image */}
        <div className="relative overflow-hidden rounded-[12px] bg-[#f7f6f3]">
          <img
            src={designService.getPreviewImageUrl(design)}
            alt={design.title}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover object-center transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105"
          />
          <span className="editorial-arrow absolute right-3 top-3">↗</span>
        </div>

        {/* Content */}
        <div className="mt-4 flex items-start justify-between gap-2">
          <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#121211]">
            {design.title}
          </h3>
          <span className="shrink-0 rounded-full border border-[#e5e3de] bg-[#f7f6f3] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f36a21]">
            {design.category}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#484744]">
          {design.description}
        </p>

        {/* Features */}
        {design.features && design.features.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {design.features.slice(0, 3).map((feature) => (
              <span
                key={feature}
                className="rounded-full bg-[#f1f0ed] px-2.5 py-1 text-[11px] font-semibold text-[#121211]"
              >
                {feature}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* CTA Buttons */}
      <div className="mt-5 flex items-center gap-2.5 border-t border-[#eceae4] pt-4">
        <Link
          href={`/preview/${design.slug}`}
          className="editorial-pill flex-1 justify-center"
        >
          Preview
        </Link>
        <Link
          href={`/select/${design.slug}`}
          className="editorial-pill-black group/btn flex-1 justify-center"
        >
          <span>Select</span>
          <span className="editorial-arrow !h-5 !w-5 !text-[10px]">↗</span>
        </Link>
      </div>
    </article>
  );
};
