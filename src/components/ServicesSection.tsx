import React from 'react';
import {
  Bot,
  LayoutGrid,
  Monitor,
  Smartphone,
  Puzzle,
  Webhook,
  ArrowUpRight,
} from 'lucide-react';
import type { LocaleDictionary } from '../i18n/types';
import { TslLogoMark } from './TslLogo';

interface ServicesSectionProps {
  t: LocaleDictionary;
  onSelectService: (serviceKey: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  bot: <Bot className="h-5 w-5" />,
  webapp: <LayoutGrid className="h-5 w-5" />,
  desktop: <Monitor className="h-5 w-5" />,
  mobile: <Smartphone className="h-5 w-5" />,
  extension: <Puzzle className="h-5 w-5" />,
  api: <Webhook className="h-5 w-5" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ t, onSelectService }) => {
  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] leading-tight">
            <span>{t.services.titleStart}</span>
            <span className="text-gradient-tsl">{t.services.titleGradient}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* 6 Expert Service Cards matching Image 3 */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, idx) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.formKey)}
              className={`group tsl-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-left cursor-pointer focus:outline-none ${
                idx === 0 ? 'tsl-card-active' : ''
              }`}
            >
              {/* Subtle corner watermark matching Image 3 */}
              <TslLogoMark className="pointer-events-none absolute -bottom-3 -right-3 h-16 w-auto text-slate-100 transition-colors duration-300 group-hover:text-blue-50" />

              {/* Top row: Icon box + hover arrow */}
              <div className="flex items-start justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50/70 text-[#1d7afc] shadow-xs transition-colors group-hover:bg-[#1d7afc] group-hover:text-white">
                  {SERVICE_ICONS[service.id] ?? <LayoutGrid className="h-5 w-5" />}
                </div>

                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d7afc] text-white transition-all duration-300 ${
                    idx === 0
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 mt-8">
                <h3 className="text-lg font-bold text-slate-950">{service.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-500">
                  {service.description}
                </p>
                <div className="mt-4 inline-flex items-center rounded-md bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500 border border-slate-100">
                  {service.stack}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-[#1d7afc] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-5px_rgba(29,122,252,0.5)] transition-all hover:bg-[#1a6be0] hover:shadow-[0_14px_30px_-5px_rgba(29,122,252,0.65)]"
          >
            {t.services.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
};
