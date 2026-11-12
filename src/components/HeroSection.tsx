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
        <div className="mt-20 sm:mt-24 pb-28 sm:pb-36">
          <p className="mx-auto max-w-lg text-xs sm:text-sm text-slate-400 leading-relaxed">
            {t.hero.trustedIntro}
          </p>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 items-center justify-items-center text-slate-300/80">
            {/* Logo 1 */}
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-semibold tracking-wider uppercase opacity-80 hover:opacity-100 transition-opacity">
              <span className="h-5 w-5 rounded border-4 border-current inline-block" />
              <span>INSYNC</span>
            </div>
            {/* Logo 2 (TSL) */}
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-semibold tracking-wider opacity-95">
              <TslLogoMark className="h-4 w-auto text-white" />
              <span>The Senior Log</span>
            </div>
            {/* Logo 3 */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-80 hover:opacity-100 transition-opacity">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/15 text-xs font-bold">
                L
              </span>
              <span>LogistPOS</span>
            </div>
            {/* Logo 4 */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-80 hover:opacity-100 transition-opacity">
              <span className="inline-flex gap-0.5 items-end h-4">
                <span className="w-1 h-2 bg-current rounded-t" />
                <span className="w-1 h-4 bg-current rounded-t" />
                <span className="w-1 h-3 bg-current rounded-t" />
              </span>
              <span>FinFlowCore</span>
            </div>
            {/* Logo 5 */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-80 hover:opacity-100 transition-opacity">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-current text-[10px] font-bold">
                ✓
              </span>
              <span>BotBoost</span>
            </div>
            {/* Logo 6 */}
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold opacity-80 hover:opacity-100 transition-opacity">
              <span className="text-lg leading-none">✦</span>
              <span>NexusCloud</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Glowing Horizon Curve Transition to White Section (exact Image 1 effect) */}
      <div className="pointer-events-none relative h-28 sm:h-36 w-full overflow-hidden">
        <div
          className="absolute inset-x-0 bottom-0 h-44 rounded-t-[100%] blur-2xl opacity-90"
          style={{
            background:
              'radial-gradient(ellipse at center bottom, #ffffff 15%, #93c5fd 48%, #6366f1 72%, rgba(4,5,10,0) 95%)',
          }}
        />
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-20 sm:h-28 w-full fill-white"
        >
          <path d="M0,120 L0,76 Q720,-24 1440,76 L1440,120 Z" />
        </svg>
      </div>
    </section>
  );
};
