import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X, Globe } from 'lucide-react';
import type { LangCode, LocaleDictionary } from '../i18n/types';
import { SUPPORTED_LANGS } from '../i18n/translations';
import { TslLogo } from './TslLogo';

interface NavbarProps {
  lang: LangCode;
  t: LocaleDictionary;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, t }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, href: '#hero', active: true },
    { label: t.nav.services, href: '#services', hasDropdown: true },
    { label: t.nav.pricing, href: '#pricing' },
    { label: t.nav.about, href: '#performance' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05060b]/85 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href={`/${lang}#hero`}
          className="group flex items-center focus:outline-none"
          aria-label="The Senior Log Home"
        >
          <TslLogo variant="dark" size="md" />
        </a>

        {/* Center Floating Glass Pill Nav (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2 py-1.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
        >
          {navItems.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </a>
                {servicesOpen && (
                  <div className="absolute left-0 top-full pt-2 w-52">
                    <div className="rounded-2xl border border-white/12 bg-[#0c0f1a]/95 p-2 shadow-2xl backdrop-blur-xl">
                      <a
                        href="#services"
                        className="block rounded-xl px-3.5 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white"
                      >
                        {t.nav.services}
                      </a>
                      <a
                        href="#solutions"
                        className="block rounded-xl px-3.5 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white"
                      >
                        {t.nav.solutionsLink}
                      </a>
                      <a
                        href="#network"
                        className="block rounded-xl px-3.5 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white"
                      >
                        {t.nav.networkLink}
                      </a>
                      <a
                        href="#faq"
                        className="block rounded-xl px-3.5 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white"
                      >
                        {t.nav.faqLink}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-white/10 text-white border border-white/15'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Right Language Route Switcher + Request a Quote CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div
            className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] p-1 backdrop-blur-md"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-slate-400" />
            {SUPPORTED_LANGS.map((item) => {
              const isActive = item.code === lang;
              return (
                <Link
                  key={item.code}
                  to={`/${item.code}`}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-[#1d7afc] text-white shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-[#1d7afc] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_22px_-4px_rgba(29,122,252,0.65)] transition-all hover:bg-[#1a6be0] hover:shadow-[0_10px_28px_-4px_rgba(29,122,252,0.8)]"
          >
            {t.nav.requestQuote}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] p-0.5">
            {SUPPORTED_LANGS.map((item) => (
              <Link
                key={item.code}
                to={`/${item.code}`}
                className={`rounded-full px-2 py-1 text-[11px] font-semibold ${
                  item.code === lang ? 'bg-[#1d7afc] text-white' : 'text-slate-300'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#070912]/95 px-4 py-5 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#1d7afc] px-4 py-3 text-sm font-semibold text-white"
            >
              {t.nav.requestQuote}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
