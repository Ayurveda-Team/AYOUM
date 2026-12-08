import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { GLOBAL_VISION_SECTION } from '../data/ayoumData';

gsap.registerPlugin(ScrollTrigger);

export function AyoumGlobalVisionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const saplingRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        saplingRef.current,
        { y: -35, scale: 0.96 },
        {
          y: 35,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      );

      gsap.fromTo(
        '.vision-phase-tile',
        { opacity: 0, y: 30, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#040A07] px-6 py-14 sm:px-10 sm:py-20"
    >
      <img
        ref={saplingRef}
        src="/images/ayoum/hero-sapling.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[560px] w-[560px] object-contain opacity-32 mix-blend-screen"
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-emerald-300 uppercase">
            {GLOBAL_VISION_SECTION.eyebrow}
          </p>
          <h2 className="font-serif-luxury mt-3 text-4xl leading-tight font-medium text-[#F4F6F0] sm:text-5xl">
            {GLOBAL_VISION_SECTION.headline}
          </h2>
        </div>

        {/* Hairline 6-Phase Expansion Matrix */}
        <div className="mt-12 grid divide-y divide-white/10 overflow-hidden rounded-[2rem] border border-white/12 bg-[#07130D]/90 md:grid-cols-2 md:divide-x lg:grid-cols-3">
          {GLOBAL_VISION_SECTION.phases.map((item, idx) => (
            <motion.div
              key={item.phase}
              whileHover={{ backgroundColor: 'rgba(13, 68, 50, 0.55)', y: -2 }}
              transition={{ duration: 0.2 }}
              className="vision-phase-tile group flex min-h-[210px] flex-col justify-between p-8 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-emerald-400/35 bg-emerald-400/12 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-emerald-300 uppercase">
                  {item.phase}
                </span>
                <span className="font-condensed-hero text-3xl font-bold text-amber-300/75 transition-colors group-hover:text-amber-300">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="font-serif-luxury mt-8 text-2xl leading-snug font-medium text-[#F4F6F0]">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
