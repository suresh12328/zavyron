import React from 'react';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { Hero } from '../components/Hero';
import { InsightsSection } from '../components/InsightsSection';
import { LabsSection } from '../components/LabsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ServicesSection } from '../components/ServicesSection';
import { SkillsSection } from '../components/SkillsSection';
import { useRouter } from '../utils/router';

interface HomePageProps {
  onSelectServiceInquiry: (subject: string) => void;
}

export function HomePage({ onSelectServiceInquiry }: HomePageProps) {
  const { navigate } = useRouter();

  return (
    <>
      <Hero />

      {/* Professional Brand Introduction */}
      <section className="py-12 sm:py-14 border-b border-slate-200/80 dark:border-[#AAB6CC]/10 bg-white/60 dark:bg-[#0A1225]/55">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-xs tracking-[0.16em] text-[#0866FF] dark:text-[#00D9FF] mb-1.5">
              INTERNATIONAL TECHNOLOGY BRAND
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Engineering Clarity at Global Scale
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base leading-relaxed text-slate-600 dark:text-[#AAB6CC]">
              ZAVYRON brings together applied Artificial Intelligence exploration, defensive Cyber
              Security education, modern Web Development, Cloud Computing patterns, and software
              engineering discipline under one cohesive vision: building dependable digital
              experiences designed for a better tomorrow.
            </p>
          </div>
        </div>
      </section>

      <ProjectsSection featuredOnly onViewAll={() => navigate('/projects')} />
      <AboutSection />
      <ServicesSection onSelectServiceInquiry={onSelectServiceInquiry} />
      <LabsSection />
      <SkillsSection />
      <InsightsSection compact onViewAll={() => navigate('/insights')} />
      <ContactSection />
    </>
  );
}
