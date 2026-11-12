import React, { useEffect, useState } from 'react';
import type { LangCode, LocaleDictionary, SolutionItem } from '../i18n/types';
import { translations } from '../i18n/translations';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { SolutionsSection } from '../components/SolutionsSection';
import { PerformanceSection } from '../components/PerformanceSection';
import { ServicesSection } from '../components/ServicesSection';
import { PricingSection } from '../components/PricingSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';
import { NetworkSection } from '../components/NetworkSection';
import { FaqSection } from '../components/FaqSection';
import { CtaBannerFooter } from '../components/CtaBannerFooter';
import { LegalModal, SolutionModal } from '../components/PolicyModal';

interface LandingPageProps {
  lang: LangCode;
}

export const LandingPage: React.FC<LandingPageProps> = ({ lang }) => {
  const t: LocaleDictionary = translations[lang];

  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [contactMode, setContactMode] = useState<'quote' | 'call' | null>(null);
  const [planNote, setPlanNote] = useState<string | null>(null);
  const [activeSolution, setActiveSolution] = useState<SolutionItem | null>(null);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'cookies' | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.ogTitle);
    setMeta('meta[property="og:description"]', t.meta.ogDescription);
  }, [lang, t]);

  const scrollToContact = (mode: 'quote' | 'call', serviceKey?: string, note?: string) => {
    setContactMode(mode);
    if (serviceKey) setSelectedService(serviceKey);
    if (note) setPlanNote(note);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar lang={lang} t={t} />

      <main>
        <HeroSection t={t} />
        <SolutionsSection t={t} onSelectSolution={(sol) => setActiveSolution(sol)} />
        <PerformanceSection t={t} />
        <ServicesSection
          t={t}
          onSelectService={(serviceKey) => scrollToContact('quote', serviceKey)}
        />
        <PricingSection
          t={t}
          onSubscribe={() => scrollToContact('quote', undefined, `${t.pricing.planName} (${t.pricing.price}${t.pricing.period})`)}
          onBookCall={() => scrollToContact('call')}
        />
        <TestimonialsSection t={t} />
        <ContactSection
          lang={lang}
          t={t}
          preselectedService={selectedService}
          preselectedMode={contactMode}
          preselectedPlan={planNote}
          onOpenLegal={(type) => setLegalModal(type)}
        />
        <NetworkSection t={t} />
        <FaqSection t={t} onBookCall={() => scrollToContact('call')} />
      </main>

      <CtaBannerFooter
        lang={lang}
        t={t}
        onBookCall={() => scrollToContact('call')}
        onOpenLegal={(type) => setLegalModal(type)}
      />

      <SolutionModal
        solution={activeSolution}
        t={t}
        onClose={() => setActiveSolution(null)}
        onRequestDemo={(name) => {
          setActiveSolution(null);
          scrollToContact('quote', undefined, `Demo: ${name}`);
        }}
      />

      <LegalModal type={legalModal} t={t} onClose={() => setLegalModal(null)} />
    </div>
  );
};
