import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useRouter } from '../utils/router';
import { DigitalEarth } from './DigitalEarth';

export function Hero() {
  const { navigate } = useRouter();

  return (
    <section
      id="home-hero"
      className="relative overflow-hidden zav-grid-bg border-b border-slate-200/80 dark:border-[#AAB6CC]/10"
    >
      {/* Atmospheric subtle radial gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#0866FF]/8 dark:bg-[#0866FF]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[460px] h-[460px] rounded-full bg-[#8B45FF]/7 dark:bg-[#8B45FF]/18 blur-[120px]"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-tech text-xs sm:text-sm tracking-[0.18em] text-[#0866FF] dark:text-[#00D9FF] font-medium">
              {BRAND.heroKicker}
            </p>

            <h1
              className="font-display font-bold tracking-tight leading-[1.06] text-[clamp(2.25rem,4.6vw,4rem)] zav-metallic-text"
              style={{ textWrap: 'balance' }}
            >
              {BRAND.heroHeading}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base font-display font-semibold tracking-wide text-slate-900 dark:text-white">
              <span>{BRAND.name}</span>
              <span aria-hidden="true" className="text-slate-400 dark:text-[#AAB6CC]/60">
                ·
              </span>
              <span className="font-mono-tech text-xs sm:text-sm tracking-widest text-slate-600 dark:text-[#AAB6CC]">
                {BRAND.tagline}
              </span>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#AAB6CC] max-w-2xl">
              {BRAND.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0866FF] to-[#6E3AFF] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 bg-white/80 dark:bg-[#0A1225]/80 text-slate-900 dark:text-white hover:border-[#0866FF] dark:hover:border-[#00D9FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF]"
              >
                <MessageSquare className="w-4 h-4 text-[#0866FF] dark:text-[#00D9FF]" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </button>
            </div>
          </div>

          {/* Right Interactive 3D Digital Earth */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <DigitalEarth />
          </div>
        </div>

        {/* Full-Width Core Domains & Philosophy Strip */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 dark:border-[#AAB6CC]/12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC]/80 mb-1">
              Brand Philosophy
            </p>
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {BRAND.philosophy}
            </p>
          </div>
          <div className="md:col-span-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-[#AAB6CC]">
            {BRAND.focusAreas.map((area, idx) => (
              <React.Fragment key={area}>
                <span>{area}</span>
                {idx < BRAND.focusAreas.length - 1 && (
                  <span aria-hidden="true" className="text-slate-400 dark:text-[#AAB6CC]/40">
                    /
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
