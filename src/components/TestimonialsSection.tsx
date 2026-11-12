import React, { useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import type { LocaleDictionary } from '../i18n/types';

interface TestimonialsSectionProps {
  t: LocaleDictionary;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ t }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="testimonials" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
            <span>{t.testimonials.titleStart}</span>
            <span className="text-gradient-tsl">{t.testimonials.titleGradient}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* 3-Column Masonry-feel Grid with Bottom Gradient Fade matching Image 4 */}
        <div className="relative mt-14">
          <div
            className={`grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 transition-all duration-500 ${
              expanded ? 'max-h-[2400px]' : 'max-h-[680px] overflow-hidden'
            }`}
          >
            {t.testimonials.items.map((item, idx) => (
              <article
                key={idx}
                className={`tsl-card flex flex-col justify-between rounded-2xl p-6 ${
                  item.featured ? 'tsl-card-active' : ''
                }`}
              >
                <p className="text-sm leading-relaxed text-slate-600">{item.quote}</p>

                <div className="mt-6 flex items-center gap-3.5 pt-2">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarBg} text-xs font-bold text-white shadow-sm`}
                  >
                    {item.initials}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-950">{item.name}</div>
                    <div className="text-xs text-slate-400">{item.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Smooth White Bottom Fade matching Image 4 */}
          {!expanded && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/85 to-transparent"
            />
          )}
        </div>

        {/* Load More / Show Less Button */}
        <div className="relative z-10 mt-6 text-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:border-blue-300 hover:text-slate-950 cursor-pointer"
          >
            <span>{expanded ? t.testimonials.showLess : t.testimonials.loadMore}</span>
            {expanded ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </section>
  );
};
