import React from 'react';
import { Phone, Mail } from 'lucide-react';
import type { LangCode, LocaleDictionary } from '../i18n/types';
import { IsometricAppIcon } from './IsometricAppIcon';
import { TslLogo } from './TslLogo';
import { TelegramIcon, InstagramIcon } from './ContactSection';

interface CtaBannerFooterProps {
  lang: LangCode;
  t: LocaleDictionary;
  onBookCall: () => void;
  onOpenLegal: (type: 'privacy' | 'terms' | 'cookies') => void;
}

const StarburstIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-[#3b82f6]" fill="currentColor" aria-hidden="true">
    <path d="M12 1L14.2 8.2L21.5 5.5L16.4 11.4L23 14.5L15.6 15.6L18 23L12 17.5L6 23L8.4 15.6L1 14.5L7.6 11.4L2.5 5.5L9.8 8.2L12 1Z" />
  </svg>
);

export const CtaBannerFooter: React.FC<CtaBannerFooterProps> = ({
  lang,
  t,
  onBookCall,
  onOpenLegal,
}) => {
  const topTrack = [...t.ctaBanner.marqueeTop, ...t.ctaBanner.marqueeTop, ...t.ctaBanner.marqueeTop];
  const bottomTrack = [
    ...t.ctaBanner.marqueeBottom,
    ...t.ctaBanner.marqueeBottom,
    ...t.ctaBanner.marqueeBottom,
  ];

  return (
    <div className="relative bg-[#04050a] text-white overflow-hidden">
      {/* Top White-to-Dark Smooth Aurora Transition matching Reference */}
      <div className="relative w-full h-44 sm:h-56 overflow-hidden pointer-events-none select-none">
        {/* Layer 1: Inverted continuous multi-stop linear gradient from white to dark */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #ffffff 0%, #bfdbfe 12%, #60a5fa 22%, #2563eb 38%, #14285e 60%, #060b1e 80%, #04050a 100%)',
          }}
        />

        {/* Layer 2: Wide luminous electric-blue aurora glow */}
        <div
          className="absolute inset-x-[-10%] bottom-[15%] h-[85%] opacity-85 blur-[48px]"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 50%, #60a5fa 0%, #3b82f6 40%, #1d4ed8 72%, transparent 100%)',
          }}
        />

        {/* Layer 3: Central vibrant radiant light */}
        <div
          className="absolute inset-x-[-5%] bottom-[30%] h-[75%] opacity-90 blur-[36px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 45%, #93c5fd 0%, #818cf8 40%, transparent 80%)',
          }}
        />

        {/* Layer 4: Soft white mist blend at the top for 100% seamless flush transition from white section */}
        <div
          className="absolute inset-x-0 top-0 h-16 sm:h-20"
          style={{
            background:
              'linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.4) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* CTA Banner with Grid & Floating 3D Icons */}
      <section className="relative bg-dark-grid pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-64 w-[680px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[110px]"
        />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Floating 3D Isometric Badges */}
          <div className="pointer-events-none hidden md:block">
            <div className="animate-float-left absolute left-4 top-6">
              <IsometricAppIcon variant="blue" size="md" />
            </div>
            <div className="animate-float-right absolute right-6 -top-8">
              <IsometricAppIcon variant="green" size="md" />
            </div>
            <div className="animate-float-right absolute right-2 -bottom-6">
              <IsometricAppIcon variant="cyan" size="md" />
            </div>
          </div>

          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] leading-tight">
            <span className="text-gradient-tsl-light block">{t.ctaBanner.titleGradient}</span>
            <span className="text-white block mt-1">{t.ctaBanner.titleWhite}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm sm:text-base text-slate-400 leading-relaxed">
            {t.ctaBanner.subtitle}
          </p>

          <button
            type="button"
            onClick={onBookCall}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#1d7afc] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-4px_rgba(29,122,252,0.7)] transition-all hover:bg-[#1a6be0] cursor-pointer"
          >
            <span>{t.ctaBanner.ctaButton}</span>
            <Phone className="h-4 w-4" />
          </button>
        </div>

        {/* Dual Marquee Strips */}
        <div className="mt-20 space-y-4 overflow-hidden select-none">
          {/* Top Row */}
          <div className="animate-marquee-left items-center gap-8">
            {topTrack.map((word, idx) => (
              <div key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span className="text-2xl sm:text-4xl font-bold tracking-wide text-white/95 uppercase">
                  {word}
                </span>
                <StarburstIcon />
              </div>
            ))}
          </div>

          {/* Bottom Row */}
          <div className="animate-marquee-right items-center gap-8">
            {bottomTrack.map((word, idx) => (
              <div key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span className="text-2xl sm:text-4xl font-bold tracking-wide text-white/85 uppercase">
                  {word}
                </span>
                <StarburstIcon />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="border-t border-white/10 bg-[#030408] pt-14 pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand + Direct Contacts & Socials */}
            <div className="md:col-span-5 flex flex-col justify-between">
              <div>
                <a href={`/${lang}#hero`} className="inline-flex items-center">
                  <TslLogo variant="dark" size="md" />
                </a>
                <p className="mt-4 max-w-xs text-xs sm:text-sm leading-relaxed text-slate-400">
                  {t.footer.tagline}
                </p>

                {/* Direct Phone & Email in Footer */}
                <div className="mt-5 space-y-2">
                  <a
                    href="tel:+998502222213"
                    className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-300 transition-colors hover:text-blue-400"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-blue-400">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span>+998 50 222 22 13</span>
                  </a>
                  <br />
                  <a
                    href="mailto:theseniorloguz@gmail.com"
                    className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-300 transition-colors hover:text-indigo-400"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-indigo-400">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <span>theseniorloguz@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Social Media Channels with Interactive Hover */}
              <div className="mt-7">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-3">
                  {t.footer.followUs}
                </div>
                <div className="flex items-center gap-3">
                  {/* Telegram */}
                  <a
                    href="https://t.me/theseniorlog"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                    className="group inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/70 hover:bg-sky-500/10 hover:text-sky-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.25)]"
                  >
                    <TelegramIcon className="h-4 w-4 text-sky-400 transition-transform group-hover:scale-110" />
                    <span>@theseniorlog</span>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://instagram.com/theseniorlog"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="group inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-500/70 hover:bg-pink-500/10 hover:text-pink-400 hover:shadow-[0_0_20px_rgba(244,63,94,0.25)]"
                  >
                    <InstagramIcon className="h-4 w-4 text-pink-400 transition-transform group-hover:scale-110" />
                    <span>@theseniorlog</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 3 Footer Columns */}
            <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold text-white">{t.footer.colCompany}</h3>
                <ul className="mt-4 space-y-2.5">
                  {t.footer.linksCompany.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs sm:text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">{t.footer.colServices}</h3>
                <ul className="mt-4 space-y-2.5">
                  {t.footer.linksServices.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs sm:text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">{t.footer.colSupport}</h3>
                <ul className="mt-4 space-y-2.5">
                  {t.footer.linksSupport.map((link) => (
                    <li key={link.label}>
                      {link.modal ? (
                        <button
                          type="button"
                          onClick={() => onOpenLegal(link.modal!)}
                          className="text-xs sm:text-sm text-slate-400 transition-colors hover:text-white cursor-pointer text-left"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="text-xs sm:text-sm text-slate-400 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <div>{t.footer.copyright}</div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-slate-300 cursor-pointer"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-slate-300 cursor-pointer"
              >
                {t.footer.terms}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('cookies')}
                className="hover:text-slate-300 cursor-pointer"
              >
                {t.footer.cookies}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
