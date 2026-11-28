import React from 'react';
import { LabsSection } from '../components/LabsSection';
import { PageHeader } from '../components/PageHeader';
import { SkillsSection } from '../components/SkillsSection';

export function SkillsPage() {
  return (
    <>
      <PageHeader
        kicker="TECHNICAL STACK & INTERACTIVE LABS"
        title="Skills, AI Lab & Defensive Cyber Lab"
        description="Review ZAVYRON technical skill areas alongside interactive educational demonstrations for AI pipelines and defensive cybersecurity."
      />
      <SkillsSection />
      <LabsSection />
    </>
  );
}
