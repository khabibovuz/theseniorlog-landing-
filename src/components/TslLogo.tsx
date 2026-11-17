import React from 'react';

interface TslLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Official TSL brand mark (from the master brand assets).
 */
export const TslLogoMark: React.FC<{ className?: string; variant?: 'light' | 'dark' }> = ({
  className = 'h-6 w-auto',
  variant = 'dark',
}) => {
  const src = variant === 'light' ? '/brand/tsl-mark-black.png' : '/brand/tsl-mark-white.png';
  return (
    <img
      src={src}
      alt="TSL"
      className={`object-contain select-none ${className}`}
      draggable={false}
    />
  );
};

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
      <TslLogoMark variant={variant} className={`${markSize} w-auto shrink-0`} />
      {showWordmark && (
        <span className={`font-bold tracking-[0.14em] uppercase ${textSize}`}>
          The Senior Log
        </span>
      )}
    </span>
  );
};
