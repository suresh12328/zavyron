import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { PageHeader } from '../components/PageHeader';
import { CONTACT_CONFIG } from '../data/contact';

interface ContactPageProps {
  initialSubject?: string;
}

export function ContactPage({ initialSubject }: ContactPageProps) {
  return (
    <>
      <PageHeader
        kicker="CONTACT ZAVYRON"
        title={CONTACT_CONFIG.heading}
        description="Connect directly via email, WhatsApp, GitHub, LinkedIn, or Facebook, or prepare a validated email inquiry below."
      />
      <ContactSection initialSubject={initialSubject} />
    </>
  );
}
