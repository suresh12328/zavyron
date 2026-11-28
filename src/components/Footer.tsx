import React from 'react';
import { BRAND, type RoutePath } from '../data/brand';
import { CONTACT_CONFIG } from '../data/contact';
import { useRouter } from '../utils/router';
import { ZavyronLogo } from './ZavyronLogo';

const QUICK_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Blog', path: '/insights' },
  { label: 'Contact', path: '/contact' },
];

export function Footer() {
  const { navigate } = useRouter();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-white dark:bg-[#040814] border-t border-slate-200 dark:border-[#AAB6CC]/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200 dark:border-[#AAB6CC]/12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF] rounded"
            >
              <ZavyronLogo size={30} />
            </a>
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF]">
              {BRAND.tagline}
            </p>
            <p className="text-sm text-slate-600 dark:text-[#AAB6CC] max-w-sm leading-relaxed">
              {BRAND.philosophy}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Quick Links
            </h2>
            <ul className="space-y-2">
              {QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="text-sm text-slate-600 dark:text-[#AAB6CC] hover:text-[#0866FF] dark:hover:text-[#00D9FF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact Links */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Connect
            </h2>
            <ul className="space-y-2">
              {CONTACT_CONFIG.channels.map((ch) => (
                <li key={ch.id}>
                  <a
                    href={ch.href}
                    target={ch.id === 'email' ? undefined : '_blank'}
                    rel={ch.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-[#AAB6CC] hover:text-[#0866FF] dark:hover:text-[#00D9FF] transition-colors"
                  >
                    <span className="font-medium text-slate-800 dark:text-white/90">
                      {ch.label}:
                    </span>
                    <span>{ch.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#AAB6CC]/80">
          <p>{BRAND.copyright}</p>
          <p>{BRAND.philosophy}</p>
        </div>
      </div>
    </footer>
  );
}
