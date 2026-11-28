import React from 'react';
import { AboutSection } from '../components/AboutSection';
import { PageHeader } from '../components/PageHeader';
import { BRAND } from '../data/brand';

export function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="ABOUT ZAVYRON"
        title={BRAND.aboutTitle}
        description={BRAND.philosophy}
      />
      <AboutSection />
    </>
  );
}
