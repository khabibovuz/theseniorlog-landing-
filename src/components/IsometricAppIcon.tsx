import React from 'react';

interface IsometricAppIconProps {
  variant: 'blue' | 'green' | 'cyan';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * 3D isometric stacked squircle icon matching reference Images 2, 5, and 7.
 */
export const IsometricAppIcon: React.FC<IsometricAppIconProps> = ({
  variant,
  size = 'lg',
  className = '',
}) => {
  const palettes = {
    blue: {
      top: 'from-[#1d7afc] to-[#2563eb] shadow-[0_20px_35px_-10px_rgba(37,99,235,0.55)]',
      mid: 'bg-[#3b82f6]/55',
      back: 'bg-[#60a5fa]/35',
    },
    green: {
      top: 'from-[#65d428] to-[#3ca80e] shadow-[0_20px_35px_-10px_rgba(74,222,128,0.45)]',
      mid: 'bg-[#7be03e]/55',
      back: 'bg-[#a3e635]/35',
    },
    cyan: {
      top: 'from-[#22b8ff] to-[#0ea5e9] shadow-[0_20px_35px_-10px_rgba(14,165,233,0.5)]',
      mid: 'bg-[#38bdf8]/55',
      back: 'bg-[#7dd3fc]/35',
    },
  };

  const dims =
    size === 'sm'
      ? 'w-14 h-14'
      : size === 'md'
        ? 'w-20 h-20'
        : 'w-28 h-28 sm:w-32 sm:h-32';

  const palette = palettes[variant];

  return (
    <div className={`relative inline-flex items-center justify-center ${dims} ${className}`}>
      {/* Back isometric layer */}
      <div
        className={`absolute inset-2 rounded-[26%] ${palette.back} backdrop-blur-sm transition-transform duration-500 group-hover:translate-x-[-4px] group-hover:translate-y-[8px]`}
        style={{
          transform: 'perspective(600px) rotateX(22deg) rotateZ(-14deg) translate(-8px, 14px)',
        }}
      />
      {/* Middle isometric layer */}
      <div
        className={`absolute inset-2 rounded-[26%] ${palette.mid} backdrop-blur-sm transition-transform duration-500 group-hover:translate-x-[-2px] group-hover:translate-y-[4px]`}
        style={{
          transform: 'perspective(600px) rotateX(22deg) rotateZ(-14deg) translate(-4px, 7px)',
        }}
      />
      {/* Top glossy icon tile */}
      <div
        className={`relative flex h-4/5 w-4/5 items-center justify-center rounded-[26%] bg-gradient-to-br ${palette.top} text-white transition-transform duration-500 group-hover:-translate-y-1`}
        style={{
          transform: 'perspective(600px) rotateX(22deg) rotateZ(-14deg)',
        }}
      >
        <div className="pointer-events-none absolute inset-0 rounded-[26%] border border-white/30" />
        {variant === 'blue' && (
          <svg viewBox="0 0 64 64" className="h-1/2 w-1/2 text-white" fill="none">
            <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="5.5" strokeDasharray="34 10" />
            <circle cx="25" cy="32" r="2.6" fill="currentColor" />
            <circle cx="32" cy="32" r="2.6" fill="currentColor" />
            <circle cx="39" cy="32" r="2.6" fill="currentColor" />
          </svg>
        )}
        {variant === 'green' && (
          <svg viewBox="0 0 64 64" className="h-1/2 w-1/2 text-white" fill="none">
            <path
              d="M17 28C19 20 26 15 34 15C41 15 47 19 49 25M47 36C45 44 38 49 30 49C23 49 17 45 15 39"
              stroke="currentColor"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle cx="26" cy="32" r="2.5" fill="currentColor" />
            <circle cx="32" cy="32" r="2.5" fill="currentColor" />
            <circle cx="38" cy="32" r="2.5" fill="currentColor" />
          </svg>
        )}
        {variant === 'cyan' && (
          <img
            src="/brand/tsl-mark-white.png"
            alt="TSL"
            className="h-2/5 w-3/4 object-contain select-none drop-shadow-md"
            draggable={false}
          />
        )}
      </div>
    </div>
  );
};
