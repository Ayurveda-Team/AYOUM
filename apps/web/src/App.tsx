import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { IntakeRole } from '@ayoum/shared';
import { AyoumAyurCoachSection } from './components/AyoumAyurCoachSection';
import { AyoumClinicOSSection } from './components/AyoumClinicOSSection';
import { AyoumFinalRevealSection } from './components/AyoumFinalRevealSection';
import { AyoumGlobalVisionSection } from './components/AyoumGlobalVisionSection';
import { AyoumNetworkEffectSection } from './components/AyoumNetworkEffectSection';
import { AyoumPlantPointsSection } from './components/AyoumPlantPointsSection';
import { AyoumProblemSection } from './components/AyoumProblemSection';
import { AyoumRootsSection } from './components/AyoumRootsSection';
import { Footer } from './components/Footer';
import { FoundingMembersSection } from './components/FoundingMembersSection';
import { HeroMotionGraphics } from './components/HeroMotionGraphics';
import { IntakeModal } from './components/IntakeModal';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';
import { fetchEcosystemSnapshot } from './lib/api';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalRole, setModalRole] = useState<IntakeRole>('waitlist');
  const lenisRef = useRef<Lenis | null>(null);
  const compactPage = window.location.pathname !== '/full';

  const refreshEcosystem = () => {
    void fetchEcosystemSnapshot();
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const openModal = (role: IntakeRole) => {
    setModalRole(role);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#040A07] text-[#F4F6F0]">
      <MagneticCursor />
      <Navbar onOpenModal={openModal} />

      <main>
        <HeroMotionGraphics
          onOpenModal={openModal}
          exploreHref={compactPage ? '#founding-members' : undefined}
        />
        {compactPage ? (
          <FoundingMembersSection />
        ) : (
          <>
            <AyoumProblemSection />
            <AyoumRootsSection />
            <AyoumClinicOSSection onOpenModal={openModal} />
            <AyoumAyurCoachSection />
            <AyoumPlantPointsSection />
            <AyoumNetworkEffectSection />
            <AyoumGlobalVisionSection />
          </>
        )}
        <AyoumFinalRevealSection onOpenModal={openModal} />
      </main>

      <Footer />

      <IntakeModal
        isOpen={modalOpen}
        role={modalRole}
        onChangeRole={setModalRole}
        onClose={() => setModalOpen(false)}
        onSuccess={refreshEcosystem}
      />
    </div>
  );
}

export default App;
