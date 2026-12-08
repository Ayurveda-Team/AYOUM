import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROBLEM_SECTION } from '../data/ayoumData';

gsap.registerPlugin(ScrollTrigger);

export function AyoumProblemSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const expandFrameRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgImgRef.current,
        { y: -30, scale: 1.08 },
        {
          y: 30,
          scale: 1,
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
        '.problem-hero-word',
        { opacity: 0, y: 38 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      gsap.fromTo(
        expandFrameRef.current,
        { scale: 0.93, y: 40, opacity: 0.65 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: expandFrameRef.current,
            start: 'top 90%',
            end: 'top 42%',
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        '.problem-cell',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: expandFrameRef.current,
            start: 'top 74%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#040A07] px-6 py-16 sm:px-10 sm:py-20"
    >
      {/* Glowing Banyan Roots & Neural Chip Atmospheric Backdrop with Parallax */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-38">
        <img
          ref={bgImgRef}
          src="/images/ayoum/problem-chip.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-70 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(4,10,7,0.25)_0%,rgba(4,10,7,0.82)_72%,#040A07_100%)]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.18),rgba(245,208,97,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <div className="problem-hero-word inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-emerald-300 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
            {PROBLEM_SECTION.eyebrow}
          </div>

          <h2 className="problem-hero-word font-serif-luxury mt-8 text-3xl leading-[1.08] font-medium text-[#9BB0A3] sm:text-5xl lg:text-6xl">
            {PROBLEM_SECTION.contrastLine1}
          </h2>
          <p className="problem-hero-word font-serif-luxury mt-4 bg-gradient-to-r from-[#F4F6F0] via-emerald-200 to-amber-200 bg-clip-text text-3xl leading-[1.08] font-medium text-transparent sm:text-5xl lg:text-6xl">
            {PROBLEM_SECTION.contrastLine2}
          </p>
        </div>

        <div
          ref={expandFrameRef}
          className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/12 bg-[#07130D]/90 shadow-[0_32px_90px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/10 px-7 py-6 sm:flex-row sm:items-center sm:px-10">
            <p className="text-base font-medium tracking-wide text-amber-200 sm:text-lg">
              {PROBLEM_SECTION.bridgeLine}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              {PROBLEM_SECTION.closingLine}
            </span>
          </div>

          <div className="relative z-10 grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
            {PROBLEM_SECTION.points.map((point, idx) => (
              <motion.div
                key={point}
                whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', y: -3 }}
                transition={{ duration: 0.25 }}
                className="problem-cell group flex flex-col justify-between p-7 transition-colors sm:min-h-[210px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-condensed-hero text-3xl font-bold text-amber-300/80 transition-colors group-hover:text-amber-300">
                    0{idx + 1}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white/15 transition-all group-hover:bg-emerald-400 group-hover:shadow-[0_0_10px_#34D399]" />
                </div>
                <p className="mt-10 text-sm leading-relaxed font-medium text-[#F4F6F0]">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 bg-[#0B3B2B] px-7 py-6 sm:px-10">
            <p className="font-serif-luxury text-2xl font-medium text-[#F4F6F0] sm:text-3xl">
              {PROBLEM_SECTION.closingLine}
            </p>
            <a
              href="#roots"
              aria-label="Explore Roots"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-300/40 bg-[#040A07]/30 text-emerald-200 transition-transform hover:translate-y-1"
            >
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
