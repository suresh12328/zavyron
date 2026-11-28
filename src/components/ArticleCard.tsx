import React, { useEffect } from 'react';
import { ArrowRight, Clock, X } from 'lucide-react';
import type { ArticleItem } from '../data/articles';
import { ImageWithFallback } from './ImageWithFallback';

interface ArticleCardProps {
  article: ArticleItem;
  onReadMore: (article: ArticleItem) => void;
}

export function ArticleCard({ article, onReadMore }: ArticleCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl zav-glass transition-transform duration-200 hover:-translate-y-1 hover:border-[#0866FF]/45 dark:hover:border-[#00D9FF]/40">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 dark:border-[#AAB6CC]/12">
        <ImageWithFallback
          src={article.image}
          alt={`${article.title} cover`}
          pattern={article.visualAccent}
          title={article.category}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col flex-1 justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-slate-500 dark:text-[#AAB6CC] mb-3">
            <span className="text-[#0866FF] dark:text-[#00D9FF] font-medium">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {article.readingTime}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
          </div>

          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-2.5">
            {article.title}
          </h3>

          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#AAB6CC] mb-5">
            {article.excerpt}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onReadMore(article)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866FF] dark:text-[#00D9FF] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF] rounded py-1 w-fit"
        >
          <span>Read More</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

interface ArticleReaderModalProps {
  article: ArticleItem | null;
  onClose: () => void;
}

export function ArticleReaderModal({ article, onClose }: ArticleReaderModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0A1225] border border-slate-200 dark:border-[#AAB6CC]/20 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[16/9] w-full border-b border-slate-200 dark:border-[#AAB6CC]/15">
          <ImageWithFallback
            src={article.image}
            alt={`${article.title} cover image`}
            pattern={article.visualAccent}
            title={article.category}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-slate-500 dark:text-[#AAB6CC] mb-2">
                <span className="text-[#0866FF] dark:text-[#00D9FF]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedLabel}</span>
              </div>
              <h3
                id="article-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight"
              >
                {article.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article reader"
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#AAB6CC]/20 flex items-center justify-center text-slate-600 dark:text-[#AAB6CC] hover:text-slate-950 dark:hover:text-white shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-[#DCE5F5]">
            {article.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#AAB6CC]/15 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500 dark:text-[#AAB6CC]">
              Editable sample insight in src/data/articles.ts
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg text-xs font-semibold text-white bg-[#0866FF] hover:opacity-95"
            >
              Close Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
