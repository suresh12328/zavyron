import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from '../utils/router';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export function PageHeader({ kicker, title, description }: PageHeaderProps) {
  const { navigate } = useRouter();

  return (
    <div className="zav-grid-bg border-b border-slate-200/80 dark:border-[#AAB6CC]/10 py-12 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-slate-600 dark:text-[#AAB6CC] hover:text-[#0866FF] dark:hover:text-[#00D9FF] mb-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF] rounded py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
          {kicker}
        </p>
        <h1
          className="font-display text-3xl sm:text-5xl font-bold tracking-tight zav-metallic-text max-w-3xl"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-[#AAB6CC] max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
