import React from 'react';
import { CONTACT_CONFIG } from '../data/contact';
import { ContactForm } from './ContactForm';

interface ContactSectionProps {
  initialSubject?: string;
}

export function ContactSection({ initialSubject }: ContactSectionProps) {
  return (
    <section id="contact-section" className="py-16 sm:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-2">
            GET IN TOUCH
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {CONTACT_CONFIG.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-[#AAB6CC]">
            {CONTACT_CONFIG.subheading}
          </p>
        </div>

        <ContactForm initialSubject={initialSubject} />
      </div>
    </section>
  );
}
