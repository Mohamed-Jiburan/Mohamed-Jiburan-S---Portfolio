import { useEffect, useMemo } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { NAV_ITEMS } from './data/portfolioData';
import { useScrollSpy } from './hooks/useScrollSpy';
import {
  getSectionFromPath,
  lockScrollUrlSync,
  scrollToSection,
  syncUrlWithSection,
} from './utils/navigation';

export function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    const initialSection = getSectionFromPath(window.location.pathname);
    if (initialSection !== 'home') {
      lockScrollUrlSync(initialSection, 500);
      requestAnimationFrame(() => {
        scrollToSection(initialSection, 'auto');
      });
    }

    const handlePopState = () => {
      const targetSection = getSectionFromPath(window.location.pathname);
      lockScrollUrlSync(targetSection, 900);
      scrollToSection(targetSection, 'smooth');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    syncUrlWithSection(activeSection);
  }, [activeSection]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F4] text-[#242824]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#242824] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F8F8F4]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
