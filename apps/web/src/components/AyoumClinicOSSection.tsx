import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  BellRing,
  Building2,
  CalendarClock,
  CreditCard,
  FileSpreadsheet,
  Megaphone,
  MessageSquare,
  Package,
  Pill,
  Users,
  Video,
} from 'lucide-react';
import type { IntakeRole } from '@ayoum/shared';
import { CLINICOS_SECTION } from '../data/ayoumData';

gsap.registerPlugin(ScrollTrigger);

interface AyoumClinicOSSectionProps {
  onOpenModal: (role: IntakeRole) => void;
}

const FEATURE_ICONS = [
  Users,
  CalendarClock,
  Video,
  FileSpreadsheet,
  BellRing,
  MessageSquare,
  Package,
  Pill,
  CreditCard,
  BarChart3,
  Users,
  Megaphone,
];

export function AyoumClinicOSSection({ onOpenModal }: AyoumClinicOSSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { opacity: 0.65, y: 40, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top 90%',
            end: 'top 42%',
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        '.clinicos-cell',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.clinicos-bento-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="clinicos"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#040A07] px-6 py-14 sm:px-10 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div
          ref={frameRef}
          className="overflow-hidden rounded-[2rem] border border-white/12 bg-[#07130D]/90 shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        >
          <div className="grid border-b border-white/10 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-emerald-300 uppercase">
                  <Building2 className="h-3.5 w-3.5" />
                  {CLINICOS_SECTION.eyebrow}
                </span>

                <h2 className="font-serif-luxury mt-5 text-3xl leading-[1.08] font-medium text-[#F4F6F0] sm:text-5xl">
                  {CLINICOS_SECTION.headline}
                </h2>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenModal('clinic')}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-xs font-semibold text-[#04140C] shadow-[0_0_24px_rgba(52,211,153,0.4)] transition-transform hover:scale-[1.03] hover:bg-emerald-300"
                >
                  Partner Your Clinic
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <span className="rounded-full border border-white/12 px-4 py-2 text-xs font-semibold text-amber-200">
                  {CLINICOS_SECTION.productName}
                </span>
              </div>
            </div>

            <div className="relative flex flex-col justify-between overflow-hidden border-t border-white/10 bg-[#0B3B2B] p-8 sm:p-12 lg:col-span-5 lg:border-l lg:border-t-0">
              <img
                src="/images/hero/mortar.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 mix-blend-luminosity"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B3B2B]/85 via-[#07261C]/80 to-[#040A07]/90"
              />
              <div className="relative z-10">
                <p className="font-condensed-hero text-5xl font-bold tracking-tight text-emerald-200 sm:text-6xl">
                  {CLINICOS_SECTION.productName}
                </p>
                <p className="mt-4 text-base leading-relaxed text-emerald-50/90 sm:text-lg">
                  {CLINICOS_SECTION.subheadline}
                </p>
              </div>
              <p className="relative z-10 mt-8 border-t border-white/15 pt-5 text-sm font-medium text-amber-200">
                {CLINICOS_SECTION.closingLine}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 px-8 py-4 sm:px-12">
            <span className="text-xs font-semibold tracking-[0.22em] text-amber-300 uppercase">
              {CLINICOS_SECTION.featuresLabel}
            </span>
            <span className="text-xs text-[#9BB0A3]">{CLINICOS_SECTION.productName}</span>
          </div>

          <div className="clinicos-bento-grid grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
            {CLINICOS_SECTION.features.map((feature, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <motion.div
                  key={feature}
                  whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="clinicos-cell group flex flex-col justify-between p-6 sm:min-h-[138px] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-[#040A07] text-emerald-300 transition-colors group-hover:bg-emerald-400 group-hover:text-[#04140C]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-condensed-hero text-lg font-semibold text-white/30 group-hover:text-amber-300">
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>
                  <p className="mt-6 text-sm font-medium text-[#F4F6F0]">{feature}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
