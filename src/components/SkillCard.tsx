import React from 'react';
import type { SkillCategory } from '../data/skills';

interface SkillCardProps {
  category: SkillCategory;
  wideLayout?: boolean;
}

export function SkillCard({ category, wideLayout = false }: SkillCardProps) {
  return (
    <section className="p-6 rounded-2xl zav-glass flex flex-col justify-between h-full">
      <div>
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {category.category}
          </h3>
          <span className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC] tabular-nums">
            {category.items.length} skills
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#AAB6CC] mb-5 leading-relaxed">
          {category.description}
        </p>

        <div className={wideLayout ? 'grid grid-cols-1 md:grid-cols-3 gap-6' : 'space-y-4'}>
          {category.items.map((skill) => (
            <div key={skill.name}>
              <div className="flex items-center justify-between gap-2 text-sm mb-1.5">
                <span className="font-medium text-slate-900 dark:text-white">
                  {skill.name}
                </span>
                <span className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC]">
                  {skill.focus}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${skill.name} focus indicator`}
                aria-valuenow={skill.levelPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-[#050B18] overflow-hidden"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0866FF] via-[#00D9FF] to-[#8B45FF]"
                  style={{ width: `${skill.levelPercent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
