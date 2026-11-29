import React from 'react';

export interface LogoProps {
  variant?: 'horizontal' | 'stacked' | 'icon' | 'mono-light' | 'mono-dark';
  className?: string;
  size?: number | string;
  alt?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  className = '',
  alt = 'Hillside Pizza & Ambarsari Kulcha',
}) => {
  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block ${className}`}
        role="img"
        aria-label={alt}
      >
        <circle cx="50" cy="50" r="44" stroke="#E8892B" strokeWidth="4" fill="#FBF5EA" strokeDasharray="8 2" />
        <path d="M 14 50 A 36 36 0 0 1 86 50 Z" fill="#E8892B" fillOpacity="0.25" />
        <circle cx="50" cy="50" r="22" fill="#E8892B" fillOpacity="0.3" />
        <ellipse cx="36" cy="36" rx="2.2" ry="1.2" transform="rotate(-25 36 36)" fill="#1E1A17" />
        <ellipse cx="48" cy="28" rx="2.2" ry="1.2" transform="rotate(15 48 28)" fill="#1E1A17" />
        <ellipse cx="62" cy="34" rx="2.2" ry="1.2" transform="rotate(-35 62 34)" fill="#1E1A17" />
        <ellipse cx="42" cy="42" rx="2" ry="1" transform="rotate(40 42 42)" fill="#1E1A17" />
        <path d="M 6 52 Q 28 38 48 48 T 88 46 L 88 50 A 42 42 0 0 1 12 78 Z" fill="#C8321F" />
        <path d="M 10 58 Q 32 46 54 54 T 92 52 L 92 56 A 44 44 0 0 1 10 74 Z" fill="#1E1A17" />
        <line x1="50" y1="50" x2="90" y2="35" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="50" y1="50" x2="88" y2="65" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center ${className}`} role="img" aria-label={alt}>
        <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16 mb-2">
          <circle cx="50" cy="50" r="44" stroke="#E8892B" strokeWidth="4" fill="#FBF5EA" strokeDasharray="8 2" />
          <path d="M 14 50 A 36 36 0 0 1 86 50 Z" fill="#E8892B" fillOpacity="0.25" />
          <circle cx="50" cy="50" r="22" fill="#E8892B" fillOpacity="0.3" />
          <ellipse cx="36" cy="36" rx="2.2" ry="1.2" transform="rotate(-25 36 36)" fill="#1E1A17" />
          <ellipse cx="48" cy="28" rx="2.2" ry="1.2" transform="rotate(15 48 28)" fill="#1E1A17" />
          <ellipse cx="62" cy="34" rx="2.2" ry="1.2" transform="rotate(-35 62 34)" fill="#1E1A17" />
          <ellipse cx="42" cy="42" rx="2" ry="1" transform="rotate(40 42 42)" fill="#1E1A17" />
          <path d="M 6 52 Q 28 38 48 48 T 88 46 L 88 50 A 42 42 0 0 1 12 78 Z" fill="#C8321F" />
          <path d="M 10 58 Q 32 46 54 54 T 92 52 L 92 56 A 44 44 0 0 1 10 74 Z" fill="#1E1A17" />
          <line x1="50" y1="50" x2="90" y2="35" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="50" y1="50" x2="88" y2="65" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="font-serif font-bold text-2xl tracking-wider text-charcoal leading-none">HILLSIDE</span>
        <div className="w-full h-px bg-sand my-1.5" />
        <span className="font-sans text-[10px] tracking-[0.25em] font-semibold text-tomato uppercase">
          Pizza &amp; Ambarsari Kulcha
        </span>
      </div>
    );
  }

  if (variant === 'mono-light') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`} role="img" aria-label={alt}>
        <svg viewBox="0 0 100 100" fill="none" className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0">
          <circle cx="50" cy="50" r="44" stroke="#E8892B" strokeWidth="4" fill="#FBF5EA" strokeDasharray="8 2" />
          <path d="M 14 50 A 36 36 0 0 1 86 50 Z" fill="#E8892B" fillOpacity="0.25" />
          <circle cx="50" cy="50" r="22" fill="#E8892B" fillOpacity="0.3" />
          <ellipse cx="36" cy="36" rx="2.2" ry="1.2" transform="rotate(-25 36 36)" fill="#1E1A17" />
          <ellipse cx="48" cy="28" rx="2.2" ry="1.2" transform="rotate(15 48 28)" fill="#1E1A17" />
          <ellipse cx="62" cy="34" rx="2.2" ry="1.2" transform="rotate(-35 62 34)" fill="#1E1A17" />
          <ellipse cx="42" cy="42" rx="2" ry="1" transform="rotate(40 42 42)" fill="#1E1A17" />
          <path d="M 6 52 Q 28 38 48 48 T 88 46 L 88 50 A 42 42 0 0 1 12 78 Z" fill="#C8321F" />
          <path d="M 10 58 Q 32 46 54 54 T 92 52 L 92 56 A 44 44 0 0 1 10 74 Z" fill="#1E1A17" />
          <line x1="50" y1="50" x2="90" y2="35" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="50" y1="50" x2="88" y2="65" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col">
          <span className="font-serif font-bold text-xl sm:text-2xl tracking-wide text-paper leading-tight">
            HILLSIDE
          </span>
          <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.2em] font-semibold text-orange uppercase mt-0.5">
            Pizza &amp; Ambarsari Kulcha
          </span>
        </div>
      </div>
    );
  }

  // Default horizontal
  return (
    <div className={`inline-flex items-center gap-3 ${className}`} role="img" aria-label={alt}>
      <svg viewBox="0 0 100 100" fill="none" className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0">
        <circle cx="50" cy="50" r="44" stroke="#E8892B" strokeWidth="4" fill="#FBF5EA" strokeDasharray="8 2" />
        <path d="M 14 50 A 36 36 0 0 1 86 50 Z" fill="#E8892B" fillOpacity="0.25" />
        <circle cx="50" cy="50" r="22" fill="#E8892B" fillOpacity="0.3" />
        <ellipse cx="36" cy="36" rx="2.2" ry="1.2" transform="rotate(-25 36 36)" fill="#1E1A17" />
        <ellipse cx="48" cy="28" rx="2.2" ry="1.2" transform="rotate(15 48 28)" fill="#1E1A17" />
        <ellipse cx="62" cy="34" rx="2.2" ry="1.2" transform="rotate(-35 62 34)" fill="#1E1A17" />
        <ellipse cx="42" cy="42" rx="2" ry="1" transform="rotate(40 42 42)" fill="#1E1A17" />
        <path d="M 6 52 Q 28 38 48 48 T 88 46 L 88 50 A 42 42 0 0 1 12 78 Z" fill="#C8321F" />
        <path d="M 10 58 Q 32 46 54 54 T 92 52 L 92 56 A 44 44 0 0 1 10 74 Z" fill="#1E1A17" />
        <line x1="50" y1="50" x2="90" y2="35" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="50" y1="50" x2="88" y2="65" stroke="#C8321F" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col">
        <span className="font-serif font-bold text-xl sm:text-2xl tracking-wide text-charcoal leading-tight">
          HILLSIDE
        </span>
        <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.2em] font-semibold text-tomato uppercase mt-0.5">
          Pizza &amp; Ambarsari Kulcha
        </span>
      </div>
    </div>
  );
};
