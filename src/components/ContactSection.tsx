import React, { useEffect, useRef, useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, Star, FileText, X } from 'lucide-react';
import type { LangCode, LocaleDictionary } from '../i18n/types';
import { IsometricAppIcon } from './IsometricAppIcon';

interface ContactSectionProps {
  lang: LangCode;
  t: LocaleDictionary;
  preselectedService: string | null;
  preselectedMode: 'quote' | 'call' | null;
  preselectedPlan?: string | null;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

const TRUST_AVATARS = [
  { initials: 'AK', bg: 'from-blue-500 to-indigo-600' },
  { initials: 'MG', bg: 'from-emerald-500 to-teal-600' },
  { initials: 'ST', bg: 'from-violet-500 to-purple-600' },
  { initials: 'DL', bg: 'from-amber-500 to-orange-600' },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  t,
  preselectedService,
  preselectedMode,
  preselectedPlan,
  onOpenLegal,
}) => {
  const [mode, setMode] = useState<'quote' | 'call'>('quote');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [callTime, setCallTime] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>(t.contact.budgetOptions[1] ?? '$5k–$8k');
  const [project, setProject] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedMode) {
      setMode(preselectedMode);
    }
  }, [preselectedMode]);

  useEffect(() => {
    if (preselectedPlan && !project) {
      setProject(preselectedPlan);
    }
  }, [preselectedPlan, project]);

  const toggleService = (key: string) => {
    setSelectedServices((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const incoming = Array.from(fileList).slice(0, 5);
    setFiles((prev) => [...prev, ...incoming].slice(0, 5));
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || (!email.trim() && !phone.trim())) {
      setStatus({ type: 'error', message: t.contact.errorMissing });
      return;
    }

    if (!agreed) {
      setStatus({ type: 'error', message: t.contact.errorAgree });
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('lang', lang);
      formData.append('mode', mode);
      formData.append('name', name.trim());
      formData.append('email', email.trim());
      formData.append('phone', phone.trim());
      formData.append('callTime', callTime.trim());
      formData.append('services', JSON.stringify(selectedServices));
      formData.append('budget', budget);
      formData.append('project', project.trim());
      files.forEach((file) => formData.append('files', file));

      const res = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setStatus({ type: 'success', message: t.contact.successDesc });
      setName('');
      setEmail('');
      setPhone('');
      setCallTime('');
      setSelectedServices([]);
      setProject('');
      setFiles([]);
      setAgreed(false);
    } catch {
      setStatus({ type: 'error', message: t.contact.errorServer });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered 3D TSL Badge matching Image 5 */}
        <div className="flex justify-center">
          <IsometricAppIcon variant="cyan" size="md" />
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] leading-tight">
            <span>{t.contact.titleStart}</span>
            <span className="text-gradient-tsl">{t.contact.titleBrand}</span>
            <span>{t.contact.titleEnd}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-slate-500 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-xl">
          {/* Segmented Tab Switcher (Get a Quote | Book a Call) */}
          <div className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100/75 p-1">
            <button
              type="button"
              onClick={() => setMode('quote')}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                mode === 'quote'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {t.contact.tabQuote}
            </button>
            <button
              type="button"
              onClick={() => setMode('call')}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                mode === 'call'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {t.contact.tabCall}
            </button>
          </div>

          {/* Name & Email Row */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                {t.contact.nameLabel}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d7afc] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                {t.contact.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d7afc] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              />
            </div>
          </div>

          {/* Extra fields for Book a Call mode */}
          {mode === 'call' && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  {t.contact.phoneLabel}
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.contact.phonePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d7afc] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  {t.contact.callTimeLabel}
                </label>
                <input
                  type="text"
                  value={callTime}
                  onChange={(e) => setCallTime(e.target.value)}
                  placeholder={t.contact.callTimePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d7afc] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                />
              </div>
            </div>
          )}

          {/* Services Checkboxes */}
          <div className="mt-6">
            <label className="block text-xs font-semibold text-slate-800 mb-3">
              {t.contact.servicesLabel}
            </label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {t.contact.serviceOptions.map((opt) => {
                const checked = selectedServices.includes(opt.key);
                return (
                  <label
                    key={opt.key}
                    className="inline-flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer select-none hover:text-slate-950"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(opt.key)}
                      className="h-4 w-4 rounded border-slate-300 text-[#1d7afc] focus:ring-[#1d7afc]"
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Budget Selector Pills */}
          <div className="mt-6">
            <label className="block text-xs font-semibold text-slate-800 mb-2.5">
              {t.contact.budgetLabel}
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {t.contact.budgetOptions.map((opt) => {
                const active = budget === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setBudget(opt)}
                    className={`rounded-xl border py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'border-[#1d7afc] bg-blue-50/70 text-[#1d7afc] shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Details */}
          <div className="mt-6">
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              {t.contact.projectLabel}
            </label>
            <textarea
              rows={4}
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder={t.contact.projectPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d7afc] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          {/* File Attachment Dropzone */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              {t.contact.attachLabel}
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors cursor-pointer ${
                dragOver
                  ? 'border-[#1d7afc] bg-blue-50/50'
                  : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
              }`}
            >
              <UploadCloud className="h-5 w-5 text-slate-400 mb-1.5" />
              <div className="text-xs sm:text-sm text-slate-500">
                <span className="font-semibold text-[#1d7afc]">{t.contact.attachClick}</span>{' '}
                <span>{t.contact.attachOr}</span>
              </div>
              <div className="mt-1 text-[11px] text-slate-400">{t.contact.attachHint}</div>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
            </div>

            {files.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {files.map((file, idx) => (
                  <span
                    key={`${file.name}-${idx}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                  >
                    <FileText className="h-3.5 w-3.5 text-blue-500" />
                    <span className="max-w-[160px] truncate">{file.name}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(idx);
                      }}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Terms & Privacy Checkbox */}
          <div className="mt-5 flex items-start gap-2.5">
            <input
              id="tsl-agree"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1d7afc] focus:ring-[#1d7afc] cursor-pointer"
            />
            <label htmlFor="tsl-agree" className="text-xs sm:text-sm text-slate-500 leading-snug">
              {t.contact.agreeStart}
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="underline decoration-slate-400 underline-offset-2 hover:text-slate-900 cursor-pointer"
              >
                {t.contact.termsLink}
              </button>
              {t.contact.agreeAnd}
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="underline decoration-slate-400 underline-offset-2 hover:text-slate-900 cursor-pointer"
              >
                {t.contact.privacyLink}
              </button>
              .
            </label>
          </div>

          {/* Status Feedback */}
          {status && (
            <div
              className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                status.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
              )}
              <div>
                {status.type === 'success' && (
                  <div className="font-bold">{t.contact.successTitle}</div>
                )}
                <div>{status.message}</div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-xl bg-[#1d7afc] py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-5px_rgba(29,122,252,0.55)] transition-all hover:bg-[#1a6be0] disabled:opacity-60 cursor-pointer"
          >
            {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
          </button>

          {/* Bottom Trusted By + Social Row matching Image 5 */}
          <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-slate-100 pt-8 sm:flex-row">
            <div>
              <div className="text-xs font-medium text-slate-400 mb-2">{t.contact.trustedBy}</div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {TRUST_AVATARS.map((av, idx) => (
                    <span
                      key={idx}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${av.bg} text-[10px] font-bold text-white shadow-xs`}
                    >
                      {av.initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <div className="text-xs font-medium text-slate-600 mt-0.5">
                    {t.contact.reviewsText}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center sm:text-right">
              <div className="text-xs font-medium text-slate-400 mb-2">{t.contact.followUs}</div>
              <div className="flex items-center gap-2">
                {[
                  { label: 'Telegram', code: 'TG', href: '#contact' },
                  { label: 'Instagram', code: 'IG', href: '#contact' },
                  { label: 'GitHub', code: 'GH', href: 'https://github.com/khabibovuz' },
                  { label: 'LinkedIn', code: 'IN', href: '#contact' },
                ].map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target={soc.href.startsWith('http') ? '_blank' : undefined}
                    rel={soc.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={soc.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 transition-colors hover:border-[#1d7afc] hover:text-[#1d7afc]"
                  >
                    {soc.code}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
