import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../components/ServicesSection';

interface ServicesPageProps {
  onSelectServiceInquiry: (subject: string) => void;
}

export function ServicesPage({ onSelectServiceInquiry }: ServicesPageProps) {
  return (
    <>
      <PageHeader
        kicker="SERVICES & CAPABILITIES"
        title="Technology Pillars Built to Innovate, Build, and Secure"
        description="Explore ZAVYRON service areas spanning Artificial Intelligence, ethical Cyber Security education, Web Development, Cloud Computing, and IT Solutions."
      />
      <ServicesSection onSelectServiceInquiry={onSelectServiceInquiry} />
    </>
  );
}
