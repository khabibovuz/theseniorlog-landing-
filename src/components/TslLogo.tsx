import React from 'react';

interface TslLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Geometric TSL monogram faithful to the official brand mark (Images 8 & 9).
 */
export const TslLogoMark: React.FC<{ className?: string }> = ({ className = 'h-6 w-auto' }) => (
  <svg
    viewBox="0 0 276 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* T */}
    <path d="M 8 10 H 104 L 84 30 H 64 V 90 H 44 V 30 H 28 L 8 10 Z" fill="currentColor" />
    {/* S */}
    <path
      d="M 114 10 H 178 L 158 30 H 122 C 112 30 112 41 122 41 H 148 C 167 41 178 52 178 65.5 C 178 79 167 90 148 90 H 78 L 98 70 H 144 C 155 70 155 59 144 59 H 116 C 95 59 86 47 86 35 C 86 28 90 22 96 17 L 114 10 Z"
      fill="currentColor"
    />
    {/* L */}
    <path d="M 188 10 H 208 V 70 H 248 L 268 90 H 188 V 10 Z" fill="currentColor" />
  </svg>
);

export const TslLogo: React.FC<TslLogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
  className = '',
}) => {
  const colorClass = variant === 'dark' ? 'text-white' : 'text-slate-950';
  const markSize = size === 'sm' ? 'h-4' : size === 'lg' ? 'h-7' : 'h-5';
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${colorClass} ${className}`}>
      <TslLogoMark className={`${markSize} w-auto shrink-0`} />
      {showWordmark && (
        <span className={`font-bold tracking-[0.14em] uppercase ${textSize}`}>
          The Senior Log
        </span>
      )}
    </span>
  );
};
