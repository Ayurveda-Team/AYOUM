import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Stethoscope } from 'lucide-react';
import type { IntakeRole } from '@ayoum/shared';
import { FINAL_REVEAL_SECTION } from '../data/ayoumData';

gsap.registerPlugin(ScrollTrigger);

interface AyoumFinalRevealSectionProps {
  onOpenModal: (role: IntakeRole) => void;
}

export function AyoumFinalRevealSection({ onOpenModal }: AyoumFinalRevealSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.banyan-tree-bg',
        { scale: 0.92, opacity: 0.45 },
        {
          scale: 1,
          opacity: 0.88,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'top 25%',
            scrub: 0.85,
          },
        },
      );

      gsap.fromTo(
        '.final-reveal-stagger',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="final-reveal"
      ref={sectionRef}
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#030806] px-6 py-16 sm:px-10 sm:py-24"
    >
      {/* Full-Screen Glowing Global Banyan Tree Backdrop Image (uncropped canopy & roots) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <img
          src="/images/ayoum/final-banyan.jpg"
          alt=""
          className="banyan-tree-bg h-full w-full object-contain object-center opacity-85 brightness-95 contrast-110 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040A07]/60 via-transparent to-[#030806]/85" />
      </div>

      {/* Split Editorial Showcase Matching Video Frames 00:10 - 00:11 */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="final-reveal-stagger font-serif-luxury text-4xl font-bold tracking-[0.18em] text-emerald-300">
            {FINAL_REVEAL_SECTION.brand}
          </p>

          <div className="final-reveal-stagger mt-5 space-y-1 text-base text-[#D8E6DD] sm:text-lg">
            <p>{FINAL_REVEAL_SECTION.banyanNarrative1}</p>
            <p className="text-amber-200">{FINAL_REVEAL_SECTION.banyanNarrative2}</p>
          </div>

          <h2 className="final-reveal-stagger font-condensed-hero mt-8 text-5xl leading-[0.9] font-bold tracking-tight text-[#F4F6F0] uppercase sm:text-7xl">
            {FINAL_REVEAL_SECTION.headline1}
            <span className="block bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-300 bg-clip-text text-transparent">
              {FINAL_REVEAL_SECTION.headline2}
            </span>
          </h2>

          <p className="final-reveal-stagger font-serif-luxury mt-5 max-w-2xl text-2xl font-medium text-[#F4F6F0] sm:text-3xl">
            {FINAL_REVEAL_SECTION.subheadline}
          </p>
        </div>

        {/* Right Floating Frosted Action Card */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="rounded-[2rem] border border-white/15 bg-[#07130D]/80 p-8 shadow-[0_32px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-10 lg:col-span-5"
        >
          <p className="font-serif-luxury text-2xl font-medium text-amber-200">
            {FINAL_REVEAL_SECTION.tagline}
          </p>
          <p className="mt-2 text-sm text-[#B8CABF]">{FINAL_REVEAL_SECTION.closingFooterLine}</p>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('waitlist')}
              className="cursor-pointer flex w-full items-center justify-between rounded-2xl bg-emerald-400 px-6 py-4 text-sm font-semibold text-[#04140C] shadow-[0_0_26px_rgba(52,211,153,0.4)] transition-transform hover:scale-[1.02] hover:bg-emerald-300"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('vaidya')}
              className="cursor-pointer flex w-full items-center justify-between rounded-2xl border border-amber-300/35 bg-amber-400/10 px-6 py-4 text-sm font-semibold text-amber-200 transition-colors hover:border-amber-300"
            >
              <span>Register as Vaidya</span>
              <Stethoscope className="h-4 w-4 text-amber-300" />
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('clinic')}
              className="cursor-pointer flex w-full items-center justify-between rounded-2xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-[#F4F6F0] transition-colors hover:border-emerald-400/50"
            >
              <span>Partner Your Clinic</span>
              <Building2 className="h-4 w-4 text-emerald-300" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
