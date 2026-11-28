import React, { useEffect } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Cpu,
  Globe,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ServiceIconKey, ServiceItem } from '../data/services';

function getServiceIcon(key: ServiceIconKey) {
  switch (key) {
    case 'brain':
      return BrainCircuit;
    case 'shield':
      return ShieldCheck;
    case 'globe':
      return Globe;
    case 'cloud':
      return Cloud;
    case 'cpu':
      return Cpu;
  }
}

interface ServiceCardProps {
  service: ServiceItem;
  onLearnMore: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
  const Icon = getServiceIcon(service.icon);

  return (
    <article className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl zav-glass transition-transform duration-200 hover:-translate-y-1 hover:border-[#0866FF]/45 dark:hover:border-[#00D9FF]/40">
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="w-11 h-11 rounded-xl bg-[#0866FF]/10 dark:bg-[#0866FF]/15 border border-[#0866FF]/25 flex items-center justify-center text-[#0866FF] dark:text-[#00D9FF]">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC]/80">
            {service.number}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-3">
          {service.title}
        </h3>

        <p className="text-sm leading-relaxed text-slate-600 dark:text-[#AAB6CC] mb-5">
          {service.summary}
        </p>

        <ul className="space-y-2 mb-6">
          {service.capabilities.map((cap) => (
            <li
              key={cap}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#DCE5F5]"
            >
              <CheckCircle2
                className="w-4 h-4 mt-0.5 shrink-0 text-[#0866FF] dark:text-[#00D9FF]"
                aria-hidden="true"
              />
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        {service.ethicalNote && (
          <p className="text-xs text-slate-500 dark:text-[#AAB6CC]/80 mb-5">
            {service.ethicalNote}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onLearnMore(service)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866FF] dark:text-[#00D9FF] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF] rounded py-1 w-fit"
      >
        <span>Learn More</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
    </article>
  );
}

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onInquire,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;
  const Icon = getServiceIcon(service.icon);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0A1225] border border-slate-200 dark:border-[#AAB6CC]/20 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0866FF]/10 dark:bg-[#0866FF]/15 border border-[#0866FF]/25 flex items-center justify-center text-[#0866FF] dark:text-[#00D9FF]">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono-tech text-xs text-slate-500 dark:text-[#AAB6CC]">
                Service {service.number}
              </p>
              <h3
                id="service-modal-title"
                className="font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {service.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#AAB6CC]/20 flex items-center justify-center text-slate-600 dark:text-[#AAB6CC] hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0866FF]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#AAB6CC] mb-6">
          {service.approach}
        </p>

        <div className="space-y-5 mb-7">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2.5">
              Core Focus Areas
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-[#DCE5F5]"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 text-[#0866FF] dark:text-[#00D9FF]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#AAB6CC]/15">
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-2.5">
              Typical Architecture &amp; Outcomes
            </h4>
            <ul className="space-y-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-600 dark:text-[#AAB6CC] flex items-start gap-2"
                >
                  <span aria-hidden="true" className="text-[#0866FF] dark:text-[#00D9FF]">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {service.ethicalNote && (
            <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-[#050B18] border border-slate-200 dark:border-[#AAB6CC]/15 text-xs text-slate-600 dark:text-[#AAB6CC]">
              {service.ethicalNote}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 dark:border-[#AAB6CC]/25 text-slate-700 dark:text-[#AAB6CC] hover:text-slate-950 dark:hover:text-white"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onInquire(service.title)}
            className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0866FF] to-[#6E3AFF] hover:opacity-95"
          >
            Discuss {service.title}
          </button>
        </div>
      </div>
    </div>
  );
}
