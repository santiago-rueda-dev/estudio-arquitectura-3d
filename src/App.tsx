import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SectionId } from '@/src/data/content';
import { ExperienceCanvas } from '@/src/components/scene/ExperienceCanvas';
import { AboutOverlay } from '@/src/components/ui/AboutOverlay';
import { ContactOverlay } from '@/src/components/ui/ContactOverlay';
import { LoadingScreen } from '@/src/components/ui/LoadingScreen';
import { NavigationHUD } from '@/src/components/ui/NavigationHUD';
import { ProjectsOverlay } from '@/src/components/ui/ProjectsOverlay';
import { ServicesOverlay } from '@/src/components/ui/ServicesOverlay';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('exterior');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Show section overlay slightly after camera glide starts settling for cinematic reveal
  const [visibleOverlay, setVisibleOverlay] = useState<SectionId | null>(null);
  const lightVeilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (
      activeSection === 'exterior' ||
      activeSection === 'overview'
    ) {
      setVisibleOverlay(null);
      return;
    }

    const delayMs = isTransitioning ? 900 : 120;
    const timer = window.setTimeout(() => {
      setVisibleOverlay(activeSection);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [activeSection, isTransitioning]);

  // Escape key returns from hotspot detail to overview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isTransitioning) {
        if (activeSection !== 'exterior' && activeSection !== 'overview') {
          setActiveSection('overview');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, isTransitioning]);

  const handleLightVeilChange = useCallback((opacity: number, duration = 0.5) => {
    if (!lightVeilRef.current) return;
    gsap.to(lightVeilRef.current, {
      opacity,
      duration,
      ease: 'sine.inOut',
    });
  }, []);

  const handleEnterHouse = useCallback(() => {
    if (isTransitioning) return;
    setActiveSection('overview');
  }, [isTransitioning]);

  const handleExitToExterior = useCallback(() => {
    if (isTransitioning) return;
    setVisibleOverlay(null);
    setActiveSection('exterior');
  }, [isTransitioning]);

  const handleBackToOverview = useCallback(() => {
    if (isTransitioning) return;
    setVisibleOverlay(null);
    setActiveSection('overview');
  }, [isTransitioning]);

  const handleNavigateSection = useCallback(
    (section: SectionId) => {
      if (isTransitioning) return;
      if (section !== activeSection) {
        setVisibleOverlay(null);
        setActiveSection(section);
      }
    },
    [activeSection, isTransitioning]
  );

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#1B1917]">
      {/* 3D Architectural Walkthrough Scene */}
      <ExperienceCanvas
        activeSection={activeSection}
        isTransitioning={isTransitioning}
        isMobile={isMobile}
        onEnterHouse={handleEnterHouse}
        onSelectSection={handleNavigateSection}
        onTransitionChange={setIsTransitioning}
        onLightVeilChange={handleLightVeilChange}
        onSceneReady={handleSceneReady}
      />

      {/* Warm Golden-Hour Threshold Light Dissolve Veil (covers doorway transition) */}
      <div
        ref={lightVeilRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-25 bg-[#F4EAD8] opacity-0"
      />

      {/* Always-Available Architectural Navigation HUD */}
      <NavigationHUD
        activeSection={activeSection}
        isTransitioning={isTransitioning}
        onEnterHouse={handleEnterHouse}
        onExitToExterior={handleExitToExterior}
        onBackToOverview={handleBackToOverview}
        onNavigateSection={handleNavigateSection}
      />

      {/* Section Overlays */}
      {visibleOverlay === 'proyectos' && (
        <ProjectsOverlay onClose={handleBackToOverview} />
      )}
      {visibleOverlay === 'contacto' && (
        <ContactOverlay onClose={handleBackToOverview} />
      )}
      {visibleOverlay === 'nosotros' && (
        <AboutOverlay onClose={handleBackToOverview} />
      )}
      {visibleOverlay === 'servicios' && (
        <ServicesOverlay
          onClose={handleBackToOverview}
          onGoToContact={() => handleNavigateSection('contacto')}
        />
      )}

      {/* Elegant Loading Overlay */}
      <LoadingScreen sceneReady={sceneReady} />
    </main>
  );
}
