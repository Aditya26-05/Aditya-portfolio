import { useState, useCallback } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ParticleField } from './components/ParticleField';
import { ScrollProgress } from './components/ScrollProgress';
import { NoiseOverlay } from './components/NoiseOverlay';
import { FloatingElements } from './components/FloatingElements';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { JourneySection } from './sections/JourneySection';
import { YearTimelineSection } from './sections/YearTimelineSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { GitHubSection } from './sections/GitHubSection';
import { ResumeSection } from './sections/ResumeSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useIsMobile } from './hooks/useMediaQuery';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {!isLoading && (
        <>
          <CustomCursor />
          <Navbar />
          <ScrollProgress />

          {/* Atmospheric layers */}
          <div className="ambient-glow fixed inset-0 w-full h-full" aria-hidden="true" />
          <div className="data-grid-bg fixed inset-0 w-full h-full pointer-events-none" aria-hidden="true" />
          <NoiseOverlay />
          <FloatingElements />

          {/* Particle background */}
          <ParticleField
            particleCount={isMobile ? 20 : 60}
            reducedMotion={reducedMotion}
          />

          {/* Main content */}
          <main className="relative z-10">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <JourneySection />
            <YearTimelineSection />
            <ProjectsSection />
            <GitHubSection />
            <ResumeSection />
            <ContactSection />
          </main>

          <div className="relative z-10">
            <Footer />
          </div>
        </>
      )}
    </>
  );
}

export default App;
