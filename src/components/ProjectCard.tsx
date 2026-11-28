import React, { useEffect } from 'react';
import { Code2, ExternalLink, Eye, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenPreview: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onOpenPreview }: ProjectCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl zav-glass transition-transform duration-200 hover:-translate-y-1 hover:border-[#0866FF]/45 dark:hover:border-[#00D9FF]/40">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 dark:border-[#AAB6CC]/12">
        <ImageWithFallback
          src={project.image}
          alt={`${project.title} concept preview`}
          pattern={project.visualPattern}
          title={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col flex-1 justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-slate-500 dark:text-[#AAB6CC] mb-2.5">
            <span className="text-[#0866FF] dark:text-[#00D9FF] font-medium">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.sampleLabel}</span>
          </div>

          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-2.5">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#AAB6CC] mb-4">
            {project.description}
          </p>

          <p className="font-mono-tech text-xs text-slate-600 dark:text-[#DCE5F5]/85 mb-6">
            {project.techStack.join(' · ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-[#AAB6CC]/12">
          <button
            type="button"
            onClick={() => onOpenPreview(project)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#0866FF] to-[#6E3AFF] hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View GitHub reference for ${project.title}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-800 dark:text-white hover:border-[#0866FF] dark:hover:border-[#00D9FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF]"
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0A1225] border border-slate-200 dark:border-[#AAB6CC]/20 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[16/9] w-full border-b border-slate-200 dark:border-[#AAB6CC]/15">
          <ImageWithFallback
            src={project.image}
            alt={`${project.title} detailed preview`}
            pattern={project.visualPattern}
            title={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech text-slate-500 dark:text-[#AAB6CC] mb-1">
                <span className="text-[#0866FF] dark:text-[#00D9FF]">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.sampleLabel}</span>
              </div>
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#AAB6CC]/20 flex items-center justify-center text-slate-600 dark:text-[#AAB6CC] hover:text-slate-950 dark:hover:text-white"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#AAB6CC]">
            {project.architectureSummary}
          </p>

          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Concept Highlights
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-[#AAB6CC]">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#0866FF] dark:text-[#00D9FF]">
                    ·
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-[#AAB6CC]/15 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC]">
              Stack: {project.techStack.join(' · ')}
            </span>
            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white hover:border-[#0866FF]"
              >
                <span>Open GitHub Reference</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#0866FF] hover:opacity-95"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
