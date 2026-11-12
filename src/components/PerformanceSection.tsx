import React, { useEffect, useRef, useState } from 'react';
import type { LocaleDictionary } from '../i18n/types';

interface PerformanceSectionProps {
  t: LocaleDictionary;
}

const AnimatedNumber: React.FC<{ target: number; active: boolean }> = ({ target, active }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId: number;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return <span>{active ? count : target}</span>;
};

export const PerformanceSection: React.FC<PerformanceSectionProps> = ({ t }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="performance" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          <span className="text-gradient-tsl">{t.performance.titleGradient}</span>{' '}
          <span>{t.performance.titleEnd}</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 text-center">
          {t.performance.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center px-3">
              <div className="text-5xl font-bold tracking-tight text-[#0d1326] sm:text-6xl">
                <AnimatedNumber target={stat.value} active={inView} />
                <span className="text-gradient-tsl font-semibold">{stat.suffix}</span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
                {stat.description}
              </p>
              <span className="mt-4 text-xs font-semibold tracking-wide text-[#2563eb]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
