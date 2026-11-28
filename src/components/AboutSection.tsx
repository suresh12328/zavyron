import React from 'react';
import { Download } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CONTACT_CONFIG } from '../data/contact';
import { ImageWithFallback } from './ImageWithFallback';

export function AboutSection() {
  return (
    <section
      id="about-section"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-[#AAB6CC]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Split Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
                ABOUT ZAVYRON
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-6"
                style={{ textWrap: 'balance' }}
              >
                {BRAND.aboutTitle}
              </h2>

              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                    Who We Are
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#AAB6CC]">
                    {BRAND.aboutSections.whoWeAre}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div className="p-5 rounded-xl zav-glass">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                      Our Vision
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#AAB6CC]">
                      {BRAND.aboutSections.vision}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl zav-glass">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                      Our Mission
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#AAB6CC]">
                      {BRAND.aboutSections.mission}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={CONTACT_CONFIG.cvDownloadUrl}
                download={CONTACT_CONFIG.cvFileName}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 bg-white dark:bg-[#0A1225] text-slate-900 dark:text-white hover:border-[#0866FF] dark:hover:border-[#00D9FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF]"
              >
                <Download className="w-4 h-4 text-[#0866FF] dark:text-[#00D9FF]" aria-hidden="true" />
                <span>Download CV / Overview (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right: Supporting Technology Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#AAB6CC]/15">
              <ImageWithFallback
                src={BRAND.aboutImage}
                alt="ZAVYRON architectural technology studio"
                pattern="cloud"
                title="ZAVYRON"
                className="w-full h-full object-cover lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Core Values Row */}
        <div className="mt-12 pt-10 border-t border-slate-200/80 dark:border-[#AAB6CC]/12">
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-6">
            Our Values
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BRAND.aboutSections.values.map((val, idx) => (
              <div
                key={val.title}
                className="p-5 rounded-xl zav-glass flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-xs text-[#0866FF] dark:text-[#00D9FF]">
                    0{idx + 1}.
                  </span>
                  <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-1.5 mb-2">
                    {val.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#AAB6CC]">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
