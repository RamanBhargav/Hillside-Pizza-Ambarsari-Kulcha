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
      <img
        src="/brand/logo.png"
        alt={alt}
        className={`inline-block object-contain ${className}`}
        role="img"
      />
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`} role="img" aria-label={alt}>
        <img
          src="/brand/logo.png"
          alt=""
          className="w-20 h-20 sm:w-24 sm:h-24 object-contain mb-3 transition-transform duration-300 group-hover:scale-105"
        />
        <span className="font-serif font-bold text-2xl tracking-wider text-charcoal leading-none">HILLSIDE</span>
        <div className="w-16 h-0.5 bg-orange/40 my-2" />
        <span className="font-sans text-[11px] tracking-[0.22em] font-bold text-tomato uppercase">
          Pizza &amp; Ambarsari Kulcha
        </span>
      </div>
    );
  }

  if (variant === 'mono-light') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`} role="img" aria-label={alt}>
        <img
          src="/brand/logo.png"
          alt=""
          className="w-11 h-11 sm:w-12 sm:h-12 object-contain flex-shrink-0 rounded-full shadow-md bg-paper p-0.5 transition-transform duration-300 group-hover:scale-105"
        />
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
      <img
        src="/brand/logo.png"
        alt=""
        className="w-11 h-11 sm:w-12 sm:h-12 object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
      />
      <div className="flex flex-col">
        <span className="font-serif font-bold text-xl sm:text-2xl tracking-wide text-charcoal leading-tight">
          HILLSIDE
        </span>
        <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.2em] font-bold text-tomato uppercase mt-0.5">
          Pizza &amp; Ambarsari Kulcha
        </span>
      </div>
    </div>
  );
};
