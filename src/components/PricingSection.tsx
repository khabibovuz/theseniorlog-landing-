import React from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import type { LocaleDictionary } from '../i18n/types';
import { TslLogoMark } from './TslLogo';

interface PricingSectionProps {
  t: LocaleDictionary;
  onBookCall: () => void;
  onSubscribe: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  t,
  onBookCall,
  onSubscribe,
}) => {
  return (
    <section id="pricing" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
            <span>{t.pricing.titleStart}</span>
            <span className="text-gradient-tsl">{t.pricing.titleGradient}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Wide Monthly Plan Card matching Image 3 */}
        <div className="relative mt-14 overflow-hidden rounded-3xl border border-[#e6ebf5] bg-white p-7 sm:p-10 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)]">
          {/* Subtle Watermark */}
          <TslLogoMark className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-auto text-slate-100/80" />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Side: Plan Title, Price & Buttons */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-bold text-gradient-tsl sm:text-[28px]">
                  {t.pricing.planName}
                </h3>
                <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563eb]">
                  {t.pricing.spotsBadge}
                </span>
              </div>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
                {t.pricing.planDescription}
              </p>

              <div className="mt-7 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                  {t.pricing.price}
                </span>
                <span className="text-sm font-medium text-slate-500">{t.pricing.period}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onSubscribe}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d7afc] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-4px_rgba(29,122,252,0.55)] transition-all hover:bg-[#1a6be0] cursor-pointer"
                >
                  <span>{t.pricing.subscribeBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onBookCall}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
                >
                  <Phone className="h-4 w-4 text-slate-600" />
                  <span>{t.pricing.bookCallBtn}</span>
                </button>
              </div>
            </div>

            {/* Right Side: Feature Checklist */}
            <div className="lg:col-span-5">
              <ul className="space-y-4">
                {t.pricing.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                      <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
