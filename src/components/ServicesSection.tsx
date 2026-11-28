import React, { useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/services';
import { useRouter } from '../utils/router';
import { ServiceCard, ServiceDetailModal } from './ServiceCard';

interface ServicesSectionProps {
  onSelectServiceInquiry?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const { navigate } = useRouter();

  const handleInquire = (serviceTitle: string) => {
    setSelectedService(null);
    if (onSelectServiceInquiry) {
      onSelectServiceInquiry(`Inquiry: ${serviceTitle}`);
    } else {
      navigate('/contact');
    }
  };

  return (
    <section
      id="services-section"
      className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-[#AAB6CC]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
            CAPABILITIES &amp; FOCUS AREAS
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Engineering Across Intelligence, Security, and Cloud
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-[#AAB6CC]">
            Five core technology disciplines structured around clarity, maintainability, and
            ethical security awareness.
          </p>
        </div>

        {/* Balanced 6-column bento grid: 3 cards across row 1, 2 wide cards across row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className={
                idx < 3
                  ? 'lg:col-span-2 flex'
                  : idx === 3
                  ? 'lg:col-span-3 flex'
                  : 'md:col-span-2 lg:col-span-3 flex'
              }
            >
              <ServiceCard service={service} onLearnMore={setSelectedService} />
            </div>
          ))}
        </div>
      </div>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquire={handleInquire}
      />
    </section>
  );
}
