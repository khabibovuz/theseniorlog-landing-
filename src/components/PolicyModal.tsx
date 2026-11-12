import React from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import type { LocaleDictionary, SolutionItem } from '../i18n/types';
import { IsometricAppIcon } from './IsometricAppIcon';

interface SolutionModalProps {
  solution: SolutionItem | null;
  t: LocaleDictionary;
  onClose: () => void;
  onRequestDemo: (solutionName: string) => void;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({
  solution,
  t,
  onClose,
  onRequestDemo,
}) => {
  if (!solution) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.solutions.modalClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-4">
          <IsometricAppIcon variant={solution.accent} size="sm" />
          <div>
            <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1d7afc]">
              {solution.badgeText}
            </span>
            <h3 className="mt-1 text-2xl font-bold text-slate-950">{solution.name}</h3>
            <p className="text-xs font-medium text-slate-500">{solution.tagline}</p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-600">{solution.description}</p>

        <div className="mt-6">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t.solutions.modalFeaturesTitle}
          </div>
          <ul className="mt-3 space-y-2.5">
            {solution.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            {t.solutions.modalClose}
          </button>
          <button
            type="button"
            onClick={() => onRequestDemo(solution.name)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1d7afc] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1a6be0] cursor-pointer"
          >
            <span>{t.solutions.modalCta}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'cookies' | null;
  t: LocaleDictionary;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, t, onClose }) => {
  if (!type) return null;

  const title =
    type === 'privacy'
      ? t.legal.privacyTitle
      : type === 'terms'
        ? t.legal.termsTitle
        : t.legal.cookiesTitle;

  const body =
    type === 'privacy'
      ? t.legal.privacyBody
      : type === 'terms'
        ? t.legal.termsBody
        : t.legal.cookiesBody;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h3 className="text-xl font-bold text-slate-950 pr-8">{title}</h3>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          {body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
