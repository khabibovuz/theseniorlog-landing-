import React from 'react';
import type { LocaleDictionary } from '../i18n/types';
import { TslLogoMark } from './TslLogo';

interface NetworkSectionProps {
  t: LocaleDictionary;
}

export const NetworkSection: React.FC<NetworkSectionProps> = ({ t }) => {
  return (
    <section id="network" className="bg-white py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
            <span>{t.network.titleStart}</span>
            <span className="text-gradient-tsl">{t.network.titleGradient}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
            {t.network.subtitle}
          </p>
        </div>

        {/* Network Diagram with Concentric Dashed SVG Arcs matching Image 6 */}
        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Soft radial light blue halo behind diagram */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-8 h-72 w-[540px] -translate-x-1/2 rounded-full bg-blue-100/55 blur-3xl"
          />

          {/* Concentric dashed SVG arcs */}
          <svg
            viewBox="0 0 700 220"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none mx-auto hidden h-44 w-full max-w-2xl sm:block"
          >
            <path
              d="M 110 210 A 240 200 0 0 1 590 210"
              stroke="#cbd5e1"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <path
              d="M 165 210 A 185 155 0 0 1 535 210"
              stroke="#cbd5e1"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <path
              d="M 225 210 A 125 105 0 0 1 475 210"
              stroke="#dbeafe"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </svg>

          {/* Top Center TSL Hub Badge */}
          <div className="relative z-10 flex justify-center sm:-mt-40 sm:mb-20">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-white shadow-[0_14px_34px_-6px_rgba(37,99,235,0.65)] ring-4 ring-white">
              <TslLogoMark className="h-5 w-auto text-white" />
            </div>
          </div>

          {/* 2 Collaborative Division Cards */}
          <div className="relative z-10 mt-8 grid grid-cols-1 gap-6 sm:mt-0 md:grid-cols-2 md:gap-10">
            {t.network.partners.map((partner) => {
              const badgeStyles =
                partner.accent === 'green'
                  ? 'from-emerald-400 to-green-600 shadow-[0_12px_28px_-6px_rgba(16,185,129,0.5)]'
                  : 'from-violet-500 to-indigo-600 shadow-[0_12px_28px_-6px_rgba(139,92,246,0.5)]';

              return (
                <div
                  key={partner.id}
                  className="tsl-card relative mt-6 rounded-2xl px-7 pt-12 pb-8 text-center"
                >
                  {/* Floating Top Badge */}
                  <div
                    className={`absolute -top-7 left-1/2 inline-flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl bg-gradient-to-br ${badgeStyles} text-base font-extrabold tracking-tight text-white ring-4 ring-white`}
                  >
                    {partner.shortCode}
                  </div>

                  <h3 className="text-xl font-bold text-slate-950">{partner.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    {partner.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
