import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ProjectsSection } from '../components/ProjectsSection';

export function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="SAMPLE PORTFOLIO SHOWCASE"
        title="Software, AI, Security & Web Architecture Concepts"
        description="Filterable sample concept projects illustrating clean engineering architecture, defensive security thinking, and modern frontend craftsmanship."
      />
      <ProjectsSection />
    </>
  );
}
