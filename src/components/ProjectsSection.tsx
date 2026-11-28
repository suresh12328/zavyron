import React, { useMemo, useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { filterProjects } from '../utils/portfolio';
import { ProjectCard, ProjectPreviewModal } from './ProjectCard';

interface ProjectsSectionProps {
  featuredOnly?: boolean;
  onViewAll?: () => void;
}

export function ProjectsSection({ featuredOnly = false, onViewAll }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    const items = filterProjects(PROJECTS, activeCategory);
    return featuredOnly && activeCategory === 'All' ? items.slice(0, 3) : items;
  }, [activeCategory, featuredOnly]);

  return (
    <section
      id="projects-section"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-[#AAB6CC]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
              PROJECT PORTFOLIO · SAMPLE CONCEPTS
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Featured Architecture &amp; Sample Works
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-[#AAB6CC]">
              Clearly labeled sample concept projects demonstrating frontend, AI workflow,
              defensive security, and systems patterns. Editable in{' '}
              <code className="font-mono-tech text-xs">src/data/projects.ts</code>.
            </p>
          </div>

          {featuredOnly && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white hover:border-[#0866FF] dark:hover:border-[#00D9FF] transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              View All Projects ({PROJECTS.length})
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/70 dark:bg-[#0A1225] border border-slate-200 dark:border-[#AAB6CC]/15 w-fit max-w-full mb-8"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF] ${
                  active
                    ? 'bg-white dark:bg-[#0866FF] text-slate-950 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-[#AAB6CC] hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Filtered Projects Grid */}
        {filtered.length === 0 ? (
          <div className="p-8 rounded-2xl zav-glass text-center">
            <p className="text-sm text-slate-600 dark:text-[#AAB6CC]">
              No sample projects match the selected category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenPreview={setPreviewProject}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
