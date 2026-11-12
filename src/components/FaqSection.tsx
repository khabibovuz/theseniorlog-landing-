import React, { useState } from 'react';
import { Phone, Plus, Minus } from 'lucide-react';
import type { LocaleDictionary } from '../i18n/types';

interface FaqSectionProps {
  t: LocaleDictionary;
  onBookCall: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ t, onBookCall }) => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl leading-tight">
              <span>{t.faq.titleStart}</span>
              <span className="text-gradient-tsl">{t.faq.titleGradient}</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed max-w-md">
              {t.faq.subtitle}
            </p>
            <button
              type="button"
              onClick={onBookCall}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#1d7afc] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-5px_rgba(29,122,252,0.5)] transition-all hover:bg-[#1a6be0] cursor-pointer"
            >
              <span>{t.faq.ctaButton}</span>
              <Phone className="h-4 w-4" />
            </button>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'border-blue-400/70 bg-white shadow-[0_14px_34px_-15px_rgba(37,99,235,0.2)]'
                      : 'border-transparent border-b-slate-100 bg-white hover:bg-slate-50/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.question}
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-500">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#1d7afc]" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-slate-500">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
