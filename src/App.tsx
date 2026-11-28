import React, { useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SkillsPage } from './pages/SkillsPage';
import { RouterProvider, useRouter } from './utils/router';
import { ThemeProvider } from './utils/theme';

function AppShell() {
  const { currentPath, navigate } = useRouter();
  const [inquirySubject, setInquirySubject] = useState('');

  const handleSelectServiceInquiry = (subject: string) => {
    setInquirySubject(subject);
    navigate('/contact');
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage onSelectServiceInquiry={handleSelectServiceInquiry} />;
      case '/projects':
        return <ProjectsPage />;
      case '/skills':
        return <SkillsPage />;
      case '/insights':
        return <InsightsPage />;
      case '/contact':
        return <ContactPage initialSubject={inquirySubject} />;
      case '/':
      default:
        return <HomePage onSelectServiceInquiry={handleSelectServiceInquiry} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] dark:bg-[#050B18] text-slate-900 dark:text-white overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0866FF] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ThemeProvider>
  );
}
