import React from 'react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SkillCard } from './SkillCard';

export function SkillsSection() {
  return (
    <section
      id="skills-section"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-[#AAB6CC]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
            TECHNICAL STACK &amp; CAPABILITIES
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Technical Skills &amp; Core Tools
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-[#AAB6CC]">
            Organized across seven technical domains. Focus labels and levels can be adjusted
            directly inside <code className="font-mono-tech text-xs">src/data/skills.ts</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              className={idx === SKILL_CATEGORIES.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <SkillCard
                category={category}
                wideLayout={idx === SKILL_CATEGORIES.length - 1}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
