import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-xl bg-white/95 dark:bg-[#0A1225]/95 border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-900 dark:text-white shadow-lg hover:border-[#0866FF] dark:hover:border-[#00D9FF] flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF]"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
