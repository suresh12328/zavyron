import React from 'react';
import { InsightsSection } from '../components/InsightsSection';
import { PageHeader } from '../components/PageHeader';

export function InsightsPage() {
  return (
    <>
      <PageHeader
        kicker="INSIGHTS & PUBLICATIONS"
        title="Technology Perspectives Across AI, Security & Cloud"
        description="Browse example articles covering Artificial Intelligence, Cyber Security, Web Development, Cloud Computing, and Technology News."
      />
      <InsightsSection />
    </>
  );
}
