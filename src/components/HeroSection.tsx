import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import type { LocaleDictionary } from '../i18n/types';
import { TslLogoMark } from './TslLogo';

interface HeroSectionProps {
  t: LocaleDictionary;
}

const AVATARS = [
  { initials: 'AK', bg: 'bg-gradient-to-br from-blue-500 to-indigo-700' },
  { initials: 'SM', bg: 'bg-gradient-to-br from-emerald-500 to-teal-700' },
  { initials: 'DR', bg: 'bg-gradient-to-br from-violet-500 to-purple-700' },
  { initials: 'TN', bg: 'bg-gradient-to-br from-sky-500 to-blue-700' },
  { initials: 'EL', bg: 'bg-gradient-to-br from-amber-500 to-orange-700' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ t }) => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#04050a] pt-28 sm:pt-36 text-white"
    >
      {/* Top Cosmic Radial Glow matching Image 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-60 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.45) 0%, rgba(79,70,229,0.22) 45%, rgba(4,5,10,0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Customer Proof Pill */}
        <div className="mb-8 inline-flex items-center gap-3.5">
          <div className="flex -space-x-2.5">
            {AVATARS.map((av, idx) => (
              <span
                key={idx}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#04050a] text-[11px] font-bold text-white shadow-md ${av.bg}`}
              >
                {av.initials}
              </span>
            ))}
          </div>
          <div className="text-left leading-tight">
            <div className="text-base font-bold text-white">{t.hero.customersCount}</div>
            <div className="text-xs text-slate-400">{t.hero.customersLabel}</div>
          </div>
        </div>

        {/* Hero Headline with Signature Blue Arrow Pill */}
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.12]">
          <span className="block">
            <span className="text-white">{t.hero.titleLine1Start}</span>
            <span className="text-gradient-tsl-light">{t.hero.titleLine1Gradient}</span>
          </span>
          <span className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-20 sm:h-12 sm:w-24 items-center justify-end rounded-full bg-gradient-to-r from-[#1d7afc] to-[#3b82f6] px-3 shadow-[0_0_28px_rgba(37,99,235,0.75)]"
            >
              <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 text-white stroke-[2.4]" />
            </span>
            <span className="text-slate-100">{t.hero.titleLine2}</span>
          </span>
          <span className="mt-2 block">
            <span className="text-white">{t.hero.titleLine3Start}</span>
            <span className="text-gradient-tsl-light">{t.hero.titleLine3Gradient}</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-400">
          {t.hero.subtitle}
        </p>

        {/* Dual CTA Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.08]"
          >
            {t.hero.ctaSecondary}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d7afc] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_-4px_rgba(29,122,252,0.75)] transition-all hover:bg-[#1a6be0] hover:shadow-[0_12px_34px_-4px_rgba(29,122,252,0.9)]"
          >
            <span>{t.hero.ctaPrimary}</span>
            <Phone className="h-4 w-4" />
          </a>
        </div>

        {/* Client / Ecosystem Logos Strip */}
        <div className="relative mt-20 sm:mt-24 pb-8 sm:pb-12">
          {/* Ambient soft glow wrapping behind the logos */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-1/2 h-48 w-full max-w-5xl -translate-x-1/2 rounded-full opacity-40 blur-[75px]"
            style={{
              background: 'radial-gradient(ellipse, #3b82f6 0%, #1e40af 45%, transparent 75%)',
            }}
          />

          <p className="mx-auto max-w-lg text-xs sm:text-sm text-slate-400 leading-relaxed">
            {t.hero.trustedIntro}
          </p>

          <div className="relative z-10 mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-3 items-center justify-items-center text-slate-300/85">
            {/* Logo 1 - INSYNC */}
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-semibold tracking-wider uppercase opacity-85 hover:opacity-100 transition-opacity">
              <svg className="h-5 w-5 text-current shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 4h7v7H4V4zm9 0h7v7h-7V4zm-9 9h7v7H4v-7zm9 0h7v7h-7v-7z" opacity="0.9" />
              </svg>
              <span>INSYNC</span>
            </div>

            {/* Logo 2 - The Senior Log (TSL) */}
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-semibold tracking-wider opacity-95">
              <TslLogoMark className="h-4 w-auto text-white" />
              <span>The Senior Log</span>
            </div>

            {/* Logo 3 - Study Buddy */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-85 hover:opacity-100 transition-opacity">
              <svg className="h-5 w-5 text-current shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              <span>Study Buddy</span>
            </div>

            {/* Logo 4 - PropFirmMasters */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-85 hover:opacity-100 transition-opacity">
              <svg className="h-5 w-5 text-current shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 19V9h3v10H4zm6 0V5h4v14h-4zm7 0V11h3v8h-3z" />
              </svg>
              <span>PropFirmMasters</span>
            </div>

            {/* Logo 5 - studicon */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-85 hover:opacity-100 transition-opacity">
              <svg className="h-5 w-5 text-current shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
              </svg>
              <span>studicon</span>
            </div>

            {/* Logo 6 - Start Eyes Glow */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-85 hover:opacity-100 transition-opacity">
              <svg className="h-5 w-5 text-current shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
              </svg>
              <span>Start Eyes Glow</span>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Horizontal Aurora Glow Transition to White Section (matches Reference Image 2) */}
      <div className="relative w-full h-44 sm:h-56 overflow-hidden pointer-events-none select-none">
        {/* Layer 1: Continuous multi-stop linear gradient from dark to pure white */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #04050a 0%, #060b1e 22%, #14285e 42%, #2563eb 64%, #60a5fa 78%, #bfdbfe 88%, #ffffff 100%)',
          }}
        />

        {/* Layer 2: Wide luminous electric-blue aurora glow */}
        <div
          className="absolute inset-x-[-10%] top-[15%] h-[85%] opacity-85 blur-[48px]"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 50%, #60a5fa 0%, #3b82f6 40%, #1d4ed8 72%, transparent 100%)',
          }}
        />

        {/* Layer 3: Central vibrant sky-blue/lavender radiant light */}
        <div
          className="absolute inset-x-[-5%] top-[30%] h-[75%] opacity-90 blur-[36px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 55%, #93c5fd 0%, #818cf8 40%, transparent 80%)',
          }}
        />

        {/* Layer 4: Soft white mist blend at the bottom for 100% seamless flush finish into white */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 sm:h-20"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.4) 40%, #ffffff 100%)',
          }}
        />
      </div>
    </section>
  );
};
