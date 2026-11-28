import React, { useState } from 'react';
import { Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  pattern?: 'ai' | 'cyber' | 'cloud' | 'software' | 'web' | 'blue' | 'cyan' | 'purple';
  title?: string;
  eager?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  pattern = 'ai',
  title,
  eager = false,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const Icon =
      pattern === 'cyber'
        ? ShieldCheck
        : pattern === 'ai' || pattern === 'purple'
        ? Sparkles
        : pattern === 'cloud' || pattern === 'cyan'
        ? Layers
        : Cpu;

    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1225] via-[#0F1F42] to-[#1A133D] text-white p-6 ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(0, 217, 255, 0.35), transparent 55%), radial-gradient(circle at 75% 75%, rgba(139, 69, 255, 0.35), transparent 55%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center">
            <Icon className="w-6 h-6 text-[#00D9FF]" aria-hidden="true" />
          </div>
          {title && (
            <span className="font-display text-sm font-semibold tracking-wide text-white/90 max-w-[22ch]">
              {title}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
