import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, CheckCircle2, Sun, Users } from 'lucide-react';
import { PLANT_POINT_SECTION } from '../data/ayoumData';

const ACTIVITY_ICONS = [Sun, CheckCircle2, BookOpen, Users, Award];

export function AyoumPlantPointsSection() {
  const [earnedIndices, setEarnedIndices] = useState<number[]>([0, 1, 2]);

  const toggleActivity = (idx: number) => {
    setEarnedIndices((prev) =>
      prev.includes(idx) ? (prev.length > 1 ? prev.filter((item) => item !== idx) : prev) : [...prev, idx],
    );
  };

  const growthScale = 1 + (earnedIndices.length / PLANT_POINT_SECTION.activities.length) * 0.04;

  return (
    <section
      id="plant-points"
      className="relative overflow-hidden bg-[#040A07] px-6 py-14 sm:px-10 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 38, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="overflow-hidden rounded-[2rem] border border-white/12 bg-[#07130D]/90 shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Full-Bleed Seed-to-Bloom Video Stage pinned to top */}
            <div className="relative flex min-h-[420px] flex-col items-center justify-end overflow-hidden border-b border-white/10 bg-[#05120D] p-8 text-center sm:p-10 lg:col-span-5 lg:min-h-[540px] lg:border-b-0 lg:border-r">
              <motion.video
                src="/videos/plant-points-growth.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{ transformOrigin: 'top center' }}
                animate={{ scale: growthScale }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A07] via-[#040A07]/20 to-transparent"
              />

              <p className="relative z-10 mt-6 font-serif-luxury text-xl text-[#F4F6F0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-2xl">
                {PLANT_POINT_SECTION.closingLine}
              </p>
            </div>

            {/* Right Hairline Interactive Rows */}
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-[0.24em] text-emerald-300 uppercase">
                  {PLANT_POINT_SECTION.eyebrow}
                </p>
                <h2 className="font-serif-luxury mt-4 text-4xl leading-tight font-medium text-[#F4F6F0] sm:text-5xl">
                  {PLANT_POINT_SECTION.headline}
                </h2>
                <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-amber-300 uppercase">
                  {PLANT_POINT_SECTION.earnLabel}
                </p>
              </div>

              <div className="mt-6 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#040A07]/75">
                {PLANT_POINT_SECTION.activities.map((activity, idx) => {
                  const active = earnedIndices.includes(idx);
                  const Icon = ACTIVITY_ICONS[idx % ACTIVITY_ICONS.length];
                  return (
                    <motion.button
                      key={activity}
                      type="button"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => toggleActivity(idx)}
                      className={`cursor-pointer flex w-full items-center justify-between px-5 py-4 text-left transition-colors ${
                        active
                          ? 'bg-emerald-400/12 text-[#F4F6F0]'
                          : 'text-[#9BB0A3] hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            active
                              ? 'border-emerald-400 bg-emerald-400 text-[#04140C]'
                              : 'border-white/15 bg-[#07130D] text-emerald-300'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium">{activity}</span>
                      </div>
                      <span
                        className={`font-condensed-hero text-lg font-bold ${
                          active ? 'text-amber-300' : 'text-white/25'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
