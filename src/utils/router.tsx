import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { type RoutePath } from '../data/brand';
import { getRouteMeta, normalizeRoutePath } from './portfolio';

interface RouterContextValue {
  currentPath: RoutePath;
  navigate: (path: RoutePath, options?: { sectionId?: string }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizeRoutePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    const meta = getRouteMeta(currentPath);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (path: RoutePath, options?: { sectionId?: string }) => {
      if (path !== currentPath) {
        window.history.pushState({}, '', path);
        setCurrentPath(path);
      }

      if (options?.sectionId) {
        requestAnimationFrame(() => {
          const target = document.getElementById(options.sectionId!);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath]
  );

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
