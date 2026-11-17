import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send, User, Phone, MessageSquare, Mail } from 'lucide-react';
import type { LangCode, LocaleDictionary } from '../i18n/types';
import { IsometricAppIcon } from './IsometricAppIcon';

interface ContactSectionProps {
  lang: LangCode;
  t: LocaleDictionary;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .37z" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  t,
  onOpenLegal,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !phone.trim()) {
      setStatus({ type: 'error', message: t.contact.errorMissing });
      return;
    }

    if (!agreed) {
      setStatus({ type: 'error', message: t.contact.errorAgree });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lang,
          name: name.trim(),
          phone: phone.trim(),
          comment: comment.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Request failed');
      }

      setStatus({ type: 'success', message: t.contact.successDesc });
      setName('');
      setPhone('');
      setComment('');
    } catch {
      setStatus({ type: 'error', message: t.contact.errorServer });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered 3D TSL Badge */}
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
          <p className="mx-auto mt-3.5 max-w-lg text-sm sm:text-base text-slate-500 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        {/* 2-Column Layout: Form on Left, Direct Contact Channels in a Vertical Column on Right */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Clean 3-Field Request Form (7 columns) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.08)]"
            >
              {/* Field 1: Ism */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  {t.contact.nameLabel} <span className="text-blue-600">*</span>
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#1d7afc] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Field 2: Telefon Raqam */}
              <div className="mt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  {t.contact.phoneLabel} <span className="text-blue-600">*</span>
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.phonePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#1d7afc] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Field 3: Izoh */}
              <div className="mt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  {t.contact.commentLabel}
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute top-3.5 left-3.5 text-slate-400">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <textarea
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.contact.commentPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-[#1d7afc] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 resize-none"
                  />
                </div>
              </div>

              {/* Privacy Agreement Checkbox */}
              <div className="mt-5 flex items-start gap-2.5">
                <input
                  id="tsl-contact-agree"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1d7afc] focus:ring-[#1d7afc] cursor-pointer"
                />
                <label htmlFor="tsl-contact-agree" className="text-xs text-slate-500 leading-snug">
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

              {/* Status Alert */}
              {status && (
                <div
                  className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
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
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1d7afc] to-[#2563eb] py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_-5px_rgba(29,122,252,0.55)] transition-all hover:from-[#1a6be0] hover:to-[#1d4ed8] hover:shadow-[0_14px_34px_-5px_rgba(29,122,252,0.7)] disabled:opacity-60 cursor-pointer"
              >
                <span>{submitting ? t.contact.submittingBtn : t.contact.submitBtn}</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Right: Direct Contacts Column (5 columns, ustun shaklida) */}
          <div className="flex flex-col gap-3.5 lg:col-span-5">
            {/* Phone */}
            <a
              href="tel:+998502222213"
              className="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-50/40 hover:shadow-md"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {t.contact.phoneDirectLabel}
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600">
                  +998 50 222 22 13
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:theseniorloguz@gmail.com"
              className="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:bg-indigo-50/40 hover:shadow-md"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {t.contact.emailLabel}
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-indigo-600 break-all sm:break-normal">
                  theseniorloguz@gmail.com
                </div>
              </div>
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/theseniorlog"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 hover:bg-sky-50/40 hover:shadow-md"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-500 transition-colors duration-300 group-hover:bg-sky-500 group-hover:text-white">
                <TelegramIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {t.contact.telegramLabel}
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-sky-600">
                  @theseniorlog
                </div>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/theseniorlog"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-pink-500 hover:bg-pink-50/40 hover:shadow-md"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600 transition-colors duration-300 group-hover:bg-gradient-to-tr group-hover:from-amber-500 group-hover:via-pink-500 group-hover:to-purple-600 group-hover:text-white">
                <InstagramIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {t.contact.instagramLabel}
                </div>
                <div className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-pink-600">
                  @theseniorlog
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
