import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Brain, Check, HeartPulse, MessageCircle, Stethoscope } from 'lucide-react';
import { ROOTS_SECTION } from '../data/ayoumData';

gsap.registerPlugin(ScrollTrigger);

const ROOT_ICONS = [Brain, Stethoscope, HeartPulse, MessageCircle];

export function AyoumRootsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProgram, setSelectedProgram] = useState(0);
  const [activeRoot, setActiveRoot] = useState<string>('root-1');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.roots-header-reveal',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      gsap.fromTo(
        '.root-deck-card',
        { opacity: 0, y: 46, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [root1, root2, root3, root4] = ROOTS_SECTION.roots;

  return (
    <section
      id="roots"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#040A07] via-[#06120C] to-[#040A07] px-6 py-14 sm:px-10 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Editorial Left-Aligned Header + Animated Pill Filter */}
        <div className="roots-header-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-emerald-300 uppercase">
              {ROOTS_SECTION.eyebrow}
            </p>
            <h2 className="font-serif-luxury mt-3 max-w-2xl text-4xl leading-tight font-medium text-[#F4F6F0] sm:text-5xl">
              {ROOTS_SECTION.eyebrow}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROOTS_SECTION.roots.map((root) => (
              <button
                key={root.id}
                type="button"
                onClick={() => setActiveRoot(root.id)}
                className={`cursor-pointer relative rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  activeRoot === root.id
                    ? 'border-emerald-400 text-[#F4F6F0]'
                    : 'border-white/12 bg-[#07130D] text-[#A8BCB0] hover:border-emerald-400/40'
                }`}
              >
                {activeRoot === root.id && (
                  <motion.span
                    layoutId="activeRootPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#0B3B2B] shadow-[0_0_20px_rgba(52,211,153,0.25)]"
                  />
                )}
                {root.rootLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Architectural Deck */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Card 01 — Signature Deep Emerald Surface with Neural Brain Backdrop */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onMouseEnter={() => setActiveRoot(root1.id)}
            className="root-deck-card relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-emerald-300/25 bg-gradient-to-br from-[#0D4432] via-[#082E22] to-[#051B14] p-8 shadow-2xl sm:p-10 lg:col-span-6"
          >
            <motion.img
              src="/images/ayoum/root-brain.jpg"
              alt=""
              aria-hidden="true"
              animate={{ scale: [1, 1.05, 1], opacity: [0.32, 0.42, 0.32] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-12 -top-10 h-80 w-80 object-contain mix-blend-screen"
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-condensed-hero text-3xl font-bold text-emerald-200/80">
                01
              </span>
              <span className="rounded-full border border-emerald-200/30 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-emerald-100 uppercase">
                {root1.rootLabel}
              </span>
            </div>

            <div className="relative z-10 mt-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400/20 text-emerald-200">
                  <Brain className="h-5 w-5" />
                </span>
                <h3 className="font-serif-luxury text-3xl font-medium text-[#F4F6F0]">
                  {root1.title}
                </h3>
              </div>

              <ul className="mt-7 divide-y divide-white/10 border-t border-white/10">
                {root1.items?.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center justify-between py-3.5 text-sm font-medium text-emerald-50"
                  >
                    <span>{item}</span>
                    <ArrowUpRight className="h-4 w-4 text-emerald-300/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 02 — Deep Obsidian & Gold Surface with Verified Vaidya Portrait */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onMouseEnter={() => setActiveRoot(root2.id)}
            className="root-deck-card botanical-card relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-8 sm:p-10 lg:col-span-6"
          >
            <img
              src="/images/ayoum/root-vaidya.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-30 brightness-75 transition-transform duration-700 hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A07] via-[#040A07]/75 to-[#040A07]/45"
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-condensed-hero text-3xl font-bold text-amber-300/80">
                02
              </span>
              <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
                {root2.rootLabel}
              </span>
            </div>

            <div className="relative z-10 mt-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-300/25 bg-[#040A07] text-amber-300">
                  <Stethoscope className="h-5 w-5" />
                </span>
                <h3 className="font-serif-luxury text-3xl font-medium text-[#F4F6F0]">
                  {root2.title}
                </h3>
              </div>

              <ul className="mt-7 divide-y divide-white/10 border-t border-white/10">
                {root2.items?.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center justify-between py-3.5 text-sm font-medium text-[#D8E6DD]"
                  >
                    <span>{item}</span>
                    <ArrowUpRight className="h-4 w-4 text-amber-300/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 03 — Disease-Specific Wellness Programs (Interactive Bento) */}
          <div
            onMouseEnter={() => setActiveRoot(root3.id)}
            className="root-deck-card rounded-[2rem] border border-white/12 bg-[#07130D]/95 p-8 sm:p-10 lg:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-4">
                <span className="font-condensed-hero text-3xl font-bold text-emerald-300">
                  03
                </span>
                <h3 className="font-serif-luxury text-3xl font-medium text-[#F4F6F0]">
                  {root3.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                {(() => {
                  const Icon = ROOT_ICONS[2];
                  return <Icon className="h-3.5 w-3.5" />;
                })()}
                {root3.rootLabel}
              </span>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#9BB0A3] uppercase">
                  {root3.subtitle}
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {root3.items?.map((program, idx) => {
                    const active = selectedProgram === idx;
                    return (
                      <motion.button
                        key={program}
                        type="button"
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedProgram(idx)}
                        className={`cursor-pointer flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm transition-all ${
                          active
                            ? 'border-emerald-400 bg-[#0B3B2B] font-semibold text-[#F4F6F0] shadow-[0_0_24px_rgba(52,211,153,0.18)]'
                            : 'border-white/10 bg-[#040A07]/75 text-[#B8CABF] hover:border-emerald-400/40'
                        }`}
                      >
                        <span>{program}</span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            active ? 'bg-amber-300 shadow-[0_0_8px_#F5D061]' : 'bg-white/20'
                          }`}
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#040A07]/85 p-6 lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedProgram}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24 }}
                  >
                    <p className="text-xs font-semibold tracking-[0.18em] text-amber-300 uppercase">
                      {root3.items?.[selectedProgram]}
                    </p>
                    <p className="mt-2 text-xs text-[#9BB0A3]">{root3.inclusionsLabel}</p>
                    <ul className="mt-4 divide-y divide-white/8">
                      {root3.inclusions?.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-center gap-3 py-3 text-sm text-[#D8E6DD]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Card 04 — WhatsApp Wellness Network */}
          <motion.div
            whileHover={{ y: -4 }}
            onMouseEnter={() => setActiveRoot(root4.id)}
            className="root-deck-card relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-r from-[#071710] via-[#0B2D20] to-[#071710] p-8 sm:p-10 lg:col-span-12"
          >
            <img
              src="/images/hero/moss-valley.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 brightness-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040A07]/90 via-[#082218]/75 to-[#040A07]/90"
            />
            <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="font-condensed-hero text-3xl font-bold text-emerald-300">
                    04
                  </span>
                  <span className="rounded-full border border-emerald-300/35 bg-emerald-400/15 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-emerald-200 uppercase">
                    {root4.rootLabel}
                  </span>
                </div>

                <h3 className="font-serif-luxury mt-4 text-3xl font-medium text-[#F4F6F0]">
                  {root4.title}
                </h3>

                <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-[#C7D8CD]">
                  {root4.taglines?.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2 text-xs font-semibold text-[#04140C]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  {root4.closingNote}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#9BB0A3] uppercase">
                  {root4.inclusionsLabel}
                </p>
                <div className="mt-4 grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#040A07]/65 sm:grid-cols-2 sm:divide-x">
                  {root4.items?.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-3 px-5 py-4 text-sm text-[#F4F6F0] transition-colors hover:bg-emerald-400/8"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
