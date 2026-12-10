import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Stethoscope,
  UserPlus,
} from 'lucide-react';
import type { IntakeRole } from '@ayoum/shared';
import { HERO_CONTENT } from '../data/ayoumData';
import { SwirlVortexCanvas } from './SwirlVortexCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroMotionGraphicsProps {
  onOpenModal: (role: IntakeRole) => void;
  exploreHref?: string;
}

interface BurstSpice {
  src: string;
  alt: string;
  wClass: string;
  zClass: string;
  openX: number;
  openY: number;
  openScale: number;
  openFlip?: boolean;
  openRot: number;
  orbitX: number;
  orbitY: number;
  orbitScale: number;
  orbitRot: number;
  delay: number;
  // Independent continuous motion parameters
  driftX: number;
  driftY: number;
  driftRot: number;
  duration: number;
}

const BURST_SPICES: BurstSpice[] = [
  // Core Turmeric Rhizomes
  { src: '/images/hero/herb-turmeric-slice.png', alt: 'Turmeric rhizome', wClass: 'w-[22%]', zClass: 'z-20', openX: 18, openY: -8, openScale: 1.05, openRot: -18, orbitX: 55, orbitY: 22, orbitScale: 1.25, orbitRot: -6, delay: 0.48, driftX: 6, driftY: 9, driftRot: 7, duration: 4.1 },
  { src: '/images/hero/herb-turmeric-slice.png', alt: '', wClass: 'w-[16%]', zClass: 'z-10', openX: -52, openY: 56, openScale: 0.9, openFlip: true, openRot: 36, orbitX: -120, orbitY: 96, orbitScale: 1.08, orbitRot: 55, delay: 0.51, driftX: -7, driftY: 8, driftRot: -9, duration: 4.9 },
  { src: '/images/hero/herb-turmeric-slice.png', alt: '', wClass: 'w-[15%]', zClass: 'z-20', openX: 48, openY: -62, openScale: 0.85, openRot: 62, orbitX: 112, orbitY: -102, orbitScale: 1.02, orbitRot: 80, delay: 0.54, driftX: 5, driftY: -10, driftRot: 11, duration: 4.5 },

  // Glossy Green Amla Berries
  { src: '/images/hero/float-amla-dark.png', alt: 'Amla Indian Gooseberry', wClass: 'w-[14%]', zClass: 'z-30', openX: -46, openY: 16, openScale: 1.08, openRot: -10, orbitX: -145, orbitY: 28, orbitScale: 1.2, orbitRot: -26, delay: 0.49, driftX: -8, driftY: 10, driftRot: 14, duration: 3.8 },
  { src: '/images/hero/float-amla-dark.png', alt: '', wClass: 'w-[11%]', zClass: 'z-10', openX: 12, openY: -54, openScale: 0.92, openRot: 18, orbitX: 18, orbitY: -135, orbitScale: 1.08, orbitRot: 35, delay: 0.52, driftX: 7, driftY: -7, driftRot: -16, duration: 4.6 },
  { src: '/images/hero/float-amla-dark.png', alt: '', wClass: 'w-[12.5%]', zClass: 'z-20', openX: 54, openY: 42, openScale: 0.95, openRot: -24, orbitX: 132, orbitY: 74, orbitScale: 1.12, orbitRot: -40, delay: 0.55, driftX: -6, driftY: -9, driftRot: 12, duration: 4.3 },

  // Single Ceylon Cinnamon Quills
  { src: '/images/hero/herb-cinnamon-single.png', alt: 'Ceylon Cinnamon quill', wClass: 'w-[25%]', zClass: 'z-20', openX: 72, openY: -36, openScale: 1.02, openRot: -34, orbitX: 146, orbitY: -64, orbitScale: 1.15, orbitRot: -16, delay: 0.5, driftX: 8, driftY: 7, driftRot: -8, duration: 5.2 },
  { src: '/images/hero/herb-cinnamon-single.png', alt: '', wClass: 'w-[21%]', zClass: 'z-10', openX: -28, openY: 74, openScale: 0.95, openRot: 58, orbitX: -82, orbitY: 136, orbitScale: 1.08, orbitRot: 74, delay: 0.53, driftX: -6, driftY: 8, driftRot: 10, duration: 4.8 },
  { src: '/images/hero/herb-cinnamon-single.png', alt: '', wClass: 'w-[19%]', zClass: 'z-30', openX: -12, openY: -18, openScale: 0.88, openRot: -68, orbitX: -48, orbitY: -98, orbitScale: 1.0, orbitRot: -52, delay: 0.56, driftX: 5, driftY: -8, driftRot: -11, duration: 5.5 },

  // Full-Piece Tulsi Leaves (fluttering independently)
  { src: '/images/hero/tulsi-leaf-1.png', alt: 'Full Tulsi leaf', wClass: 'w-[14%]', zClass: 'z-30', openX: -68, openY: -44, openScale: 1, openRot: 22, orbitX: -128, orbitY: -102, orbitScale: 1.16, orbitRot: 8, delay: 0.52, driftX: -9, driftY: 11, driftRot: 16, duration: 3.7 },
  { src: '/images/hero/tulsi-leaf-1.png', alt: '', wClass: 'w-[13%]', zClass: 'z-20', openX: 96, openY: 8, openScale: 0.94, openFlip: true, openRot: -24, orbitX: 168, orbitY: 16, orbitScale: 1.12, orbitRot: -10, delay: 0.55, driftX: 9, driftY: -9, driftRot: -18, duration: 4.2 },
  { src: '/images/hero/tulsi-leaf-1.png', alt: '', wClass: 'w-[12%]', zClass: 'z-30', openX: -18, openY: -98, openScale: 0.88, openRot: 72, orbitX: -28, orbitY: -158, orbitScale: 1.05, orbitRot: 88, delay: 0.57, driftX: 7, driftY: 10, driftRot: 14, duration: 3.9 },
  { src: '/images/hero/tulsi-leaf-1.png', alt: '', wClass: 'w-[12.5%]', zClass: 'z-10', openX: 28, openY: 86, openScale: 0.92, openFlip: true, openRot: 145, orbitX: 84, orbitY: 128, orbitScale: 1.06, orbitRot: 162, delay: 0.58, driftX: -8, driftY: -8, driftRot: -15, duration: 4.7 },

  // Elaichi (Cardamom Pods)
  { src: '/images/hero/elaichi-single-1.png', alt: 'Elaichi Cardamom pod', wClass: 'w-[7.5%]', zClass: 'z-30', openX: 44, openY: 18, openScale: 1.02, openRot: 18, orbitX: 108, orbitY: 54, orbitScale: 1.15, orbitRot: 32, delay: 0.53, driftX: 7, driftY: -8, driftRot: 18, duration: 3.6 },
  { src: '/images/hero/elaichi-single-2.png', alt: '', wClass: 'w-[7%]', zClass: 'z-20', openX: -88, openY: -6, openScale: 0.95, openRot: -34, orbitX: -165, orbitY: -24, orbitScale: 1.08, orbitRot: -52, delay: 0.56, driftX: -7, driftY: 9, driftRot: -20, duration: 4.1 },
  { src: '/images/hero/elaichi-single-1.png', alt: '', wClass: 'w-[6.8%]', zClass: 'z-10', openX: 16, openY: -86, openScale: 0.9, openRot: 52, orbitX: 54, orbitY: -148, orbitScale: 1.05, orbitRot: 68, delay: 0.59, driftX: 6, driftY: 7, driftRot: 15, duration: 4.4 },
  { src: '/images/hero/elaichi-single-2.png', alt: '', wClass: 'w-[6.8%]', zClass: 'z-30', openX: -54, openY: 96, openScale: 0.92, openRot: -18, orbitX: -116, orbitY: 138, orbitScale: 1.05, orbitRot: -38, delay: 0.6, driftX: -8, driftY: -6, driftRot: -17, duration: 3.9 },

  // Laung (Clove Buds)
  { src: '/images/hero/laung-single-1.png', alt: 'Laung Clove bud', wClass: 'w-[6.5%]', zClass: 'z-30', openX: -94, openY: 66, openScale: 1, openRot: -18, orbitX: -148, orbitY: 106, orbitScale: 1.12, orbitRot: -38, delay: 0.54, driftX: -8, driftY: 8, driftRot: 22, duration: 3.5 },
  { src: '/images/hero/laung-single-2.png', alt: '', wClass: 'w-[6%]', zClass: 'z-20', openX: 8, openY: -122, openScale: 0.94, openRot: 42, orbitX: 14, orbitY: -162, orbitScale: 1.08, orbitRot: 65, delay: 0.57, driftX: 7, driftY: -9, driftRot: -24, duration: 4.0 },
  { src: '/images/hero/laung-single-1.png', alt: '', wClass: 'w-[5.8%]', zClass: 'z-30', openX: 98, openY: -78, openScale: 0.9, openRot: 24, orbitX: 164, orbitY: -116, orbitScale: 1.05, orbitRot: 48, delay: 0.6, driftX: 6, driftY: 9, driftRot: 19, duration: 4.3 },
  { src: '/images/hero/laung-single-2.png', alt: '', wClass: 'w-[5.8%]', zClass: 'z-10', openX: 66, openY: 88, openScale: 0.88, openRot: -62, orbitX: 136, orbitY: 122, orbitScale: 1.04, orbitRot: -85, delay: 0.61, driftX: -7, driftY: -7, driftRot: -21, duration: 3.8 },

  // Chakra Phool (Star Anise)
  { src: '/images/hero/herb-star-anise.png', alt: 'Chakra Phool Star Anise', wClass: 'w-[12.5%]', zClass: 'z-30', openX: -12, openY: 106, openScale: 1, openRot: 18, orbitX: -18, orbitY: 148, orbitScale: 1.15, orbitRot: 52, delay: 0.55, driftX: 5, driftY: 9, driftRot: 18, duration: 5.0 },
  { src: '/images/hero/herb-star-anise.png', alt: '', wClass: 'w-[9.5%]', zClass: 'z-10', openX: 86, openY: -102, openScale: 0.82, openRot: -28, orbitX: 148, orbitY: -138, orbitScale: 0.96, orbitRot: 14, delay: 0.62, driftX: -6, driftY: -8, driftRot: -22, duration: 4.6 },

  // Kali Mirch (Black Peppercorns)
  { src: '/images/hero/pepper-single-1.png', alt: 'Kali Mirch Black Peppercorn', wClass: 'w-[4.4%]', zClass: 'z-30', openX: 46, openY: -112, openScale: 1, openRot: 12, orbitX: 84, orbitY: -146, orbitScale: 1.15, orbitRot: 45, delay: 0.52, driftX: 9, driftY: -10, driftRot: 28, duration: 3.2 },
  { src: '/images/hero/pepper-single-2.png', alt: '', wClass: 'w-[4.2%]', zClass: 'z-20', openX: -32, openY: 54, openScale: 0.92, openRot: -25, orbitX: -66, orbitY: 88, orbitScale: 1.08, orbitRot: -65, delay: 0.55, driftX: -9, driftY: 8, driftRot: -32, duration: 3.6 },
  { src: '/images/hero/pepper-single-3.png', alt: '', wClass: 'w-[4%]', zClass: 'z-30', openX: 112, openY: -54, openScale: 0.88, openRot: 38, orbitX: 176, orbitY: -88, orbitScale: 1.04, orbitRot: 85, delay: 0.58, driftX: 8, driftY: 9, driftRot: 26, duration: 3.4 },
  { src: '/images/hero/pepper-single-1.png', alt: '', wClass: 'w-[3.8%]', zClass: 'z-10', openX: -4, openY: 12, openScale: 0.9, openRot: 55, orbitX: -22, orbitY: 42, orbitScale: 1.05, orbitRot: 95, delay: 0.51, driftX: -8, driftY: -9, driftRot: -28, duration: 3.9 },
  { src: '/images/hero/pepper-single-2.png', alt: '', wClass: 'w-[3.8%]', zClass: 'z-30', openX: -74, openY: -86, openScale: 0.9, openRot: -45, orbitX: -142, orbitY: -126, orbitScale: 1.05, orbitRot: -95, delay: 0.6, driftX: 7, driftY: 11, driftRot: 30, duration: 3.3 },
  { src: '/images/hero/pepper-single-3.png', alt: '', wClass: 'w-[3.6%]', zClass: 'z-20', openX: 28, openY: 58, openScale: 0.86, openRot: 75, orbitX: 64, orbitY: 98, orbitScale: 1.0, orbitRot: 120, delay: 0.62, driftX: -7, driftY: -8, driftRot: -34, duration: 3.7 },
  { src: '/images/hero/pepper-single-1.png', alt: '', wClass: 'w-[3.5%]', zClass: 'z-30', openX: -108, openY: 28, openScale: 0.86, openRot: -15, orbitX: -172, orbitY: 56, orbitScale: 1.0, orbitRot: -55, delay: 0.63, driftX: 8, driftY: -7, driftRot: 24, duration: 3.5 },
];

export function HeroMotionGraphics({
  onOpenModal,
  exploreHref = '#problem',
}: HeroMotionGraphicsProps) {
  const outerPinRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);

  const uiLayerRef = useRef<HTMLDivElement | null>(null);
  const forestStreamRef = useRef<HTMLDivElement | null>(null);
  const mossLayerRef = useRef<HTMLDivElement | null>(null);
  const openTopCapRef = useRef<HTMLDivElement | null>(null);
  const openBottomCapRef = useRef<HTMLDivElement | null>(null);
  const openAuraRef = useRef<HTMLDivElement | null>(null);
  const spiceOpenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const topCapRef = useRef<HTMLDivElement | null>(null);
  const bottomCapRef = useRef<HTMLDivElement | null>(null);
  const centerAuraRef = useRef<HTMLDivElement | null>(null);
  const spiceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const vesselRevealRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 18 });

  const stageShiftX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const stageShiftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const floatShiftX = useTransform(smoothX, [-1, 1], [24, -24]);
  const floatShiftY = useTransform(smoothY, [-1, 1], [18, -18]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const openElements = spiceOpenRefs.current.filter((el): el is HTMLDivElement => el !== null);
      const scrollElements = spiceRefs.current.filter((el): el is HTMLDivElement => el !== null);

      // 1) Opening Timeline on dedicated inner refs (never touched by scrollTl!)
      gsap.set(openTopCapRef.current, { xPercent: 8.4, yPercent: 6.05, opacity: 0 });
      gsap.set(openBottomCapRef.current, { xPercent: -6.54, yPercent: -6.84, opacity: 0 });
      gsap.set(openAuraRef.current, { scale: 0.2, opacity: 0 });
      gsap.set(openElements, { x: 0, y: 0, scale: 0.12, opacity: 0 });

      const openTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      openTl
        .to([openTopCapRef.current, openBottomCapRef.current], { opacity: 1, duration: 0.45 })
        .to(openTopCapRef.current, { xPercent: -5.5, yPercent: -5.5, duration: 1.05, ease: 'power4.out' }, 0.46)
        .to(openBottomCapRef.current, { xPercent: 5.5, yPercent: 5.5, duration: 1.05, ease: 'power4.out' }, 0.46)
        .to(openAuraRef.current, { scale: 1, opacity: 1, duration: 0.9 }, 0.46);

      BURST_SPICES.forEach((sp, i) => {
        const el = spiceOpenRefs.current[i];
        if (!el) return;
        openTl.to(
          el,
          {
            x: sp.openX,
            y: sp.openY,
            scale: sp.openScale,
            scaleX: sp.openFlip ? -sp.openScale : sp.openScale,
            scaleY: sp.openScale,
            rotate: sp.openRot,
            opacity: 1,
            duration: 1.0,
            ease: 'back.out(1.45)',
          },
          sp.delay,
        );
      });

      // If browser restored scroll mid-page on refresh, complete opening immediately
      if (window.scrollY > 30) {
        openTl.progress(1);
      }

      // 2) Scroll Timeline on outer refs (scrub: true uses Lenis smoothing directly with zero double-lag!)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: outerPinRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            if (self.progress > 0.008 && openTl.progress() < 1) {
              openTl.progress(1);
            }
          },
        },
      });

      scrollTl
        .fromTo(
          uiLayerRef.current,
          { opacity: 1, scale: 1 },
          { opacity: 0, scale: 1.04, pointerEvents: 'none', duration: 0.18 },
          0.04,
        )
        .fromTo(mossLayerRef.current, { opacity: 1 }, { opacity: 0, duration: 0.22 }, 0.08)
        .fromTo(
          forestStreamRef.current,
          { opacity: 0.42, scale: 1.15, filter: 'blur(9px) brightness(0.62)' },
          { opacity: 0.88, scale: 1.04, filter: 'blur(3px) brightness(0.84)', duration: 0.34 },
          0.1,
        )
        .fromTo(
          topCapRef.current,
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1 },
          { xPercent: -125, yPercent: -105, rotate: -22, opacity: 0, duration: 0.28, ease: 'power2.in' },
          0.14,
        )
        .fromTo(
          bottomCapRef.current,
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1 },
          { xPercent: 125, yPercent: 105, rotate: 22, opacity: 0, duration: 0.28, ease: 'power2.in' },
          0.14,
        );

      BURST_SPICES.forEach((sp, i) => {
        const el = spiceRefs.current[i];
        if (!el) return;
        const dxOrbit = sp.orbitX - sp.openX;
        const dyOrbit = sp.orbitY - sp.openY;
        const dScale = sp.orbitScale / Math.max(0.1, sp.openScale);
        scrollTl
          .fromTo(
            el,
            { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 },
            {
              x: dxOrbit,
              y: dyOrbit,
              scale: dScale,
              rotate: sp.orbitRot - sp.openRot,
              duration: 0.32,
            },
            0.2,
          )
          .to(
            el,
            {
              x: -sp.openX * 0.08,
              y: -18 - sp.openY * 0.08,
              scale: 0.08,
              rotate: 220,
              opacity: 0,
              duration: 0.28,
              ease: 'power2.in',
            },
            0.56 + i * 0.008,
          );
      });

      scrollTl
        .fromTo(
          centerAuraRef.current,
          { scale: 1, opacity: 1 },
          { scale: 1.45, opacity: 0.95, duration: 0.24 },
          0.55,
        )
        .to(
          forestStreamRef.current,
          { opacity: 1, scale: 1, filter: 'blur(0px) brightness(0.98)', duration: 0.32 },
          0.68,
        )
        .to(centerAuraRef.current, { opacity: 0, duration: 0.22 }, 0.75)
        .fromTo(
          vesselRevealRef.current,
          { opacity: 0, scale: 0.9, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: 'power3.out' },
          0.76,
        );
      void scrollElements;
    }, outerPinRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  return (
    <section
      id="home"
      ref={outerPinRef}
      onMouseMove={handleMouseMove}
      className="relative h-[280vh] bg-[#040A07]"
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.95 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="pointer-events-none fixed inset-0 z-[60] bg-[#040A07]"
      />

      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#040A07]">
        {/* Live Forest & Upright Mortar Backdrop Video */}
        <div
          ref={forestStreamRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-45"
        >
          <video
            src="/videos/hero-mortar-forest.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full scale-[1.03] object-cover object-center"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(4,10,7,0.12)_0%,rgba(4,10,7,0.58)_76%,#040A07_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040A07] to-transparent" />
        </div>

        {/* Seamless Misty Moss Foreground */}
        <div
          ref={mossLayerRef}
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.28) 28%, rgba(0,0,0,0.85) 78%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.28) 28%, rgba(0,0,0,0.85) 78%, transparent 100%)',
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[330px]"
        >
          <img
            src="/images/hero/moss-valley.jpg"
            alt=""
            className="h-full w-full object-cover object-bottom opacity-75 brightness-[0.58] contrast-125"
          />
        </div>

        <SwirlVortexCanvas progressRef={progressRef} />

        {/* Center Interactive Botanical Stage */}
        <motion.div
          style={{ x: stageShiftX, y: stageShiftY }}
          className="pointer-events-none relative z-20 flex aspect-square w-full max-w-[540px] items-center justify-center"
        >
          <div ref={centerAuraRef} aria-hidden="true" className="pointer-events-none absolute inset-14">
            <div
              ref={openAuraRef}
              className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(245,208,97,0.45)_0%,rgba(52,211,153,0.24)_42%,rgba(4,10,7,0)_74%)] blur-2xl"
            />
          </div>

          {/* Capsule Halves with Separate Scroll (outer) & Opening (inner) Layers */}
          <div ref={bottomCapRef} className="absolute inset-0 z-15">
            <div ref={openBottomCapRef} className="h-full w-full">
              <motion.img
                src="/images/hero/capsule-bottom-dark.png"
                alt=""
                animate={{ y: [0, 7, 0], x: [0, 4, 0], rotate: [0, 1.8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
          <div ref={topCapRef} className="absolute inset-0 z-15">
            <div ref={openTopCapRef} className="h-full w-full">
              <motion.img
                src="/images/hero/capsule-top-dark.png"
                alt=""
                animate={{ y: [0, -7, 0], x: [0, -4, 0], rotate: [0, -1.8, 0] }}
                transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="h-full w-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>

          {/* 30 Botanical Elements — Outer handles scroll, Middle handles initial open burst, Inner motion.img keeps independent continuous float! */}
          <motion.div
            style={{ x: floatShiftX, y: floatShiftY }}
            className="absolute inset-0 z-20 flex items-center justify-center"
          >
            {BURST_SPICES.map((sp, i) => (
              <div
                key={i}
                ref={(el) => {
                  spiceRefs.current[i] = el;
                }}
                className={`absolute flex items-center justify-center ${sp.wClass} ${sp.zClass}`}
              >
                <div
                  ref={(el) => {
                    spiceOpenRefs.current[i] = el;
                  }}
                  className="flex w-full items-center justify-center"
                >
                  <motion.img
                    src={sp.src}
                    alt={sp.alt}
                    animate={{
                      y: [-sp.driftY, sp.driftY, -sp.driftY],
                      x: [-sp.driftX, sp.driftX, -sp.driftX],
                      rotate: [-sp.driftRot, sp.driftRot, -sp.driftRot],
                    }}
                    transition={{
                      duration: sp.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: (i * 0.17) % 1.8,
                    }}
                    className="h-auto w-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.78)]"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Act 1 UI Overlay Layer — Strictly exact AYOUM Hero Copy */}
        <div
          ref={uiLayerRef}
          className="absolute inset-0 z-30 mx-auto flex max-w-7xl flex-col justify-between px-6 pt-24 pb-16 sm:px-10"
        >
          {/* Top Spacer */}
          <div className="h-2" />

          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h1 className="font-condensed-hero text-[3.1rem] leading-[0.9] font-bold tracking-tight text-[#F4F6F0] uppercase sm:text-[4.6rem] xl:text-[5.2rem]">
                {HERO_CONTENT.headlineLine1}
                <span className="block bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-300 bg-clip-text text-transparent">
                  {HERO_CONTENT.headlineLine2}
                </span>
              </h1>
              <p className="font-serif-luxury mt-4 max-w-md text-xl leading-snug font-medium text-[#F4F6F0] sm:text-2xl">
                {HERO_CONTENT.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('waitlist')}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-xs font-semibold text-[#04140C] shadow-[0_0_26px_rgba(52,211,153,0.45)] transition-all hover:scale-[1.03] hover:bg-emerald-300"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Join Waitlist
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('vaidya')}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-200 backdrop-blur-md transition-all hover:border-amber-300"
                >
                  <Stethoscope className="h-3.5 w-3.5 text-amber-300" />
                  Register as Vaidya
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('clinic')}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#040A07]/65 px-4 py-2.5 text-xs font-semibold text-[#F4F6F0] backdrop-blur-md transition-all hover:border-emerald-400/50"
                >
                  <Building2 className="h-3.5 w-3.5 text-emerald-300" />
                  Partner Your Clinic
                </button>
              </div>
            </div>

            <div className="hidden lg:col-span-7 lg:block" />
          </div>

          <div className="flex flex-col items-start justify-end gap-6 lg:flex-row lg:items-end">
            <div className="relative max-w-md border-l border-emerald-400/55 pl-5 text-left">
              <span
                aria-hidden="true"
                className="absolute -left-[3.5px] top-0 h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_#F5D061]"
              />
              <p className="text-xs leading-relaxed text-[#D8E6DD]/95 sm:text-sm">
                {HERO_CONTENT.subheadline}
              </p>
            </div>
          </div>
        </div>

        {/* Act 4 Reveal Overlay */}
        <div
          ref={vesselRevealRef}
          className="pointer-events-none absolute inset-x-0 bottom-16 z-30 flex flex-col items-center px-6 text-center opacity-0"
        >
          <p className="font-serif-luxury max-w-2xl text-2xl font-medium text-[#F4F6F0] drop-shadow-lg sm:text-4xl">
            {HERO_CONTENT.tagline}
          </p>
          <div className="pointer-events-auto mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('waitlist')}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-2.5 text-xs font-semibold text-[#04140C] shadow-[0_0_24px_rgba(52,211,153,0.45)] hover:bg-emerald-300"
            >
              Join Waitlist
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('vaidya')}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-[#040A07]/75 px-5 py-2.5 text-xs font-semibold text-amber-200 backdrop-blur-md hover:border-amber-300"
            >
              Register as Vaidya
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('clinic')}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#040A07]/75 px-5 py-2.5 text-xs font-semibold text-[#F4F6F0] backdrop-blur-md hover:border-emerald-400"
            >
              Partner Your Clinic
            </button>
            <a
              href={exploreHref}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#040A07]/75 px-5 py-2.5 text-xs font-medium text-emerald-300 backdrop-blur-md hover:border-emerald-400"
            >
              Explore ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
