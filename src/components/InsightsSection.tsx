import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  ARTICLES,
  type ArticleCategory,
  type ArticleItem,
} from '../data/articles';
import { filterArticles } from '../utils/portfolio';
import { ArticleCard, ArticleReaderModal } from './ArticleCard';

interface InsightsSectionProps {
  compact?: boolean;
  onViewAll?: () => void;
}

export function InsightsSection({ compact = false, onViewAll }: InsightsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<ArticleItem | null>(null);

  const filtered = useMemo(() => {
    const items = filterArticles(ARTICLES, activeCategory, searchQuery);
    return compact && activeCategory === 'All' && !searchQuery.trim()
      ? items.slice(0, 3)
      : items;
  }, [activeCategory, compact, searchQuery]);

  return (
    <section
      id="insights-section"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-[#AAB6CC]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
              INSIGHTS &amp; EXAMPLE ARTICLES
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Technology Perspectives &amp; Notes
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-[#AAB6CC]">
              Example articles exploring AI systems, defensive cybersecurity, modern web
              interfaces, cloud habits, and industry trends.
            </p>
          </div>

          {compact && onViewAll ? (
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white hover:border-[#0866FF] dark:hover:border-[#00D9FF] transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              Browse All Insights ({ARTICLES.length})
            </button>
          ) : (
            <div className="w-full lg:w-72">
              <label htmlFor="insights-search" className="sr-only">
                Search insights articles
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="insights-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm bg-white dark:bg-[#0A1225] border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0866FF]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-200/70 dark:bg-[#0A1225] border border-slate-200 dark:border-[#AAB6CC]/15 w-fit max-w-full mb-8"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF] ${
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

        {filtered.length === 0 ? (
          <div className="p-8 rounded-2xl zav-glass text-center">
            <p className="text-sm text-slate-600 dark:text-[#AAB6CC]">
              No matching articles found for your current filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onReadMore={setReadingArticle}
              />
            ))}
          </div>
        )}
      </div>

      <ArticleReaderModal
        article={readingArticle}
        onClose={() => setReadingArticle(null)}
      />
    </section>
  );
}
