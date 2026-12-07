import React from 'react';

export function BrandLogo({ inverted = false, className = '' }) {
  return (
    <a
      href="#home"
      aria-label="Centro Connect — Back to top"
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB9F4] rounded-lg ${className}`}
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          inverted
            ? 'bg-white/10 ring-1 ring-white/25'
            : 'bg-gradient-to-br from-[#01569D] to-[#3F6DCD] shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <circle
            cx="18"
            cy="18"
            r="12"
            stroke={inverted ? '#93CFF4' : '#93CFF4'}
            strokeWidth="2"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="6"
            ry="12"
            stroke="#FFFFFF"
            strokeWidth="1.75"
          />
          <path
            d="M6.5 18H29.5"
            stroke="#4EB9F4"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="26.5" cy="10.5" r="2.5" fill="#FFFFFF" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight sm:text-xl ${
            inverted ? 'text-white' : 'text-[#01569D]'
          }`}
        >
          Centro <span className={inverted ? 'text-[#93CFF4]' : 'text-[#3F6DCD]'}>Connect</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] ${
            inverted ? 'text-[#93CFF4]/85' : 'text-[#172B3A]/60'
          }`}
        >
          Global Sourcing
        </span>
      </span>
    </a>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const isCentered = align === 'center';
  return (
    <div className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
            light
              ? 'bg-white/10 text-[#93CFF4] ring-1 ring-white/20'
              : 'bg-[#F5F9FC] text-[#3F6DCD] ring-1 ring-[#93CFF4]/60'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              light ? 'bg-[#4EB9F4]' : 'bg-[#01569D]'
            }`}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.18] ${
          light ? 'text-white' : 'text-[#172B3A]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? 'text-[#93CFF4]/90' : 'text-[#172B3A]/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
