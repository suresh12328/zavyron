import React from 'react';

interface ZavyronLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export function ZavyronLogo({ size = 32, showWordmark = true }: ZavyronLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="zav-grad-outer" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D9FF" />
            <stop offset="50%" stopColor="#0866FF" />
            <stop offset="100%" stopColor="#8B45FF" />
          </linearGradient>
        </defs>
        <polygon
          points="20,2 36,11 36,29 20,38 4,29 4,11"
          stroke="url(#zav-grad-outer)"
          strokeWidth="1.75"
          fill="rgba(8, 102, 255, 0.08)"
        />
        <path
          d="M12.5 13.5H27.5L13 26.5H27.5"
          stroke="url(#zav-grad-outer)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="13.5" r="2" fill="#00D9FF" />
        <circle cx="13" cy="26.5" r="2" fill="#8B45FF" />
      </svg>
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-wider text-slate-900 dark:text-white whitespace-nowrap shrink-0">
          ZAVYRON
        </span>
      )}
    </span>
  );
}
