import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { LocaleDictionary, SolutionItem } from '../i18n/types';
import { IsometricAppIcon } from './IsometricAppIcon';

interface SolutionsSectionProps {
  t: LocaleDictionary;
  onSelectSolution: (solution: SolutionItem) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ t, onSelectSolution }) => {
  return (
    <section id="solutions" className="bg-white pt-10 pb-20 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
            <span>{t.solutions.titleStart}</span>
            <span className="text-gradient-tsl">{t.solutions.titleGradient}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
            {t.solutions.subtitle}
          </p>
        </div>

        {/* 3 Product / Solution Cards matching Image 2 */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.solutions.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSolution(item)}
              className={`group tsl-card relative flex flex-col items-center rounded-2xl p-8 text-center cursor-pointer focus:outline-none ${
                idx === 0 ? 'tsl-card-active' : ''
              }`}
            >
              {/* Top-right blue square arrow button */}
              <span className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d7afc] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#1a6be0]">
                <ArrowUpRight className="h-4 w-4" />
              </span>

              {/* 3D Isometric Stacked App Icon */}
              <div className="my-5 flex items-center justify-center">
                <IsometricAppIcon variant={item.accent} size="lg" />
              </div>

              {/* Title & Description */}
              <h3 className="mt-4 text-xl font-bold text-slate-950">{item.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-500 line-clamp-3">
                {item.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
