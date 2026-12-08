import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { NETWORK_EFFECT_SECTION } from '../data/ayoumData';

gsap.registerPlugin(ScrollTrigger);

export function AyoumNetworkEffectSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NETWORK_EFFECT_SECTION.steps.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.net-step-card',
        { opacity: 0, y: 28, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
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
      id="network-effect"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#040A07] via-[#06140D] to-[#040A07] px-6 py-14 sm:px-10 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-emerald-300 uppercase">
              {NETWORK_EFFECT_SECTION.eyebrow}
            </p>
            <h2 className="font-serif-luxury mt-3 text-4xl font-medium text-[#F4F6F0] sm:text-5xl">
              {NETWORK_EFFECT_SECTION.closingLine}
            </h2>
          </div>
          <span className="font-condensed-hero text-4xl font-bold text-amber-300/80">
            0{activeIndex + 1} / 06
          </span>
        </div>

        {/* Hairline 6-Cell Neural Flywheel Grid */}
        <div className="mt-12 grid divide-y divide-white/10 overflow-hidden rounded-[2rem] border border-white/12 bg-[#07130D]/90 sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
          {NETWORK_EFFECT_SECTION.steps.map((step, idx) => {
            const active = activeIndex === idx;
            return (
              <motion.div
                key={step}
                onMouseEnter={() => setActiveIndex(idx)}
                animate={{
                  backgroundColor: active ? 'rgba(13, 68, 50, 0.72)' : 'rgba(7, 19, 13, 0.65)',
                }}
                transition={{ duration: 0.35 }}
                className="net-step-card relative flex min-h-[195px] flex-col justify-between p-8"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-condensed-hero text-3xl font-bold ${
                      active ? 'text-amber-300' : 'text-emerald-300/60'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-300 ${
                      active ? 'translate-x-1 text-emerald-300' : 'text-[#6B8073]'
                    }`}
                  />
                </div>
                <p className="font-serif-luxury mt-8 text-2xl leading-snug font-medium text-[#F4F6F0]">
                  {step}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
