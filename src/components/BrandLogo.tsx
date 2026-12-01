import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  showWordmark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  inverted = false,
  showWordmark = true,
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 56 : 34;
  const textClass =
    size === 'sm'
      ? 'text-base font-bold tracking-tight'
      : size === 'lg'
        ? 'text-3xl font-bold tracking-tight'
        : 'text-lg font-bold tracking-tight';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="aquaDropGrad" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={inverted ? '#FFFFFF' : '#36C5E8'} />
            <stop offset="100%" stopColor={inverted ? '#E8F8FF' : '#0878D1'} />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="14"
          fill={inverted ? 'rgba(255,255,255,0.16)' : '#E8F8FF'}
        />
        <path
          d="M24 9.5C24 9.5 13 21.8 13 29.2C13 35.4 17.9 40 24 40C30.1 40 35 35.4 35 29.2C35 21.8 24 9.5 24 9.5Z"
          fill="url(#aquaDropGrad)"
        />
        <path
          d="M19.5 30.2C19.5 32.8 21.4 34.8 24 35.1"
          stroke={inverted ? '#0878D1' : '#FFFFFF'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display ${textClass} ${
            inverted ? 'text-white' : 'text-slate-900'
          }`}
        >
          AQUA <span className={inverted ? 'text-[#E8F8FF]' : 'text-[#0878D1]'}>DROP</span>
        </span>
      )}
    </span>
  );
};
