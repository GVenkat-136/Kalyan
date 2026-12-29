import { useEffect, useState } from 'react';
import { ArsenalSection } from './components/ArsenalSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KineticCursor } from './components/KineticCursor';
import { Navbar } from './components/Navbar';
import { OperationsSection } from './components/OperationsSection';
import { ScrollVelocityRail } from './components/ScrollVelocityRail';
import { UtilitiesSection } from './components/UtilitiesSection';
import type { SectionId } from './data/portfolio';

const SECTION_IDS: SectionId[] = [
  'identity',
  'operations',
  'utilities',
  'arsenal',
  'credentials',
  'transmission',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('identity');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);
      setIsScrolled(window.scrollY > 24);

      let current: SectionId = 'identity';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 220) {
          current = id;
        }
      }
      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return (
    <div className="min-h-screen bg-void text-chalk font-sans">
      <KineticCursor />
      <Navbar activeSection={activeSection} isScrolled={isScrolled} />
      <ScrollVelocityRail activeSection={activeSection} progress={scrollProgress} />

      <main className="relative z-10">
        <HeroSection />
        <OperationsSection />
        <UtilitiesSection />
        <ArsenalSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
