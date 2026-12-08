import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BellRing,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  Loader2,
  Send,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import type { AyurCoachPreviewResponse, Dosha } from '@ayoum/shared';
import { AYURCOACH_SECTION } from '../data/ayoumData';
import { previewAyurCoach } from '../lib/api';

const DOSHA_OPTIONS: Dosha[] = ['Vata', 'Pitta', 'Kapha', 'Tridoshic'];
const CAPABILITY_ICONS = [
  HeartHandshake,
  Sun,
  Leaf,
  CheckCircle2,
  Activity,
  SlidersHorizontal,
  BellRing,
];

export function AyoumAyurCoachSection() {
  const [question, setQuestion] = useState(
    'Suggest my Dinacharya morning routine for sustained daily balance.',
  );
  const [dosha, setDosha] = useState<Dosha>('Vata');
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<AyurCoachPreviewResponse | null>(null);

  const runPreview = async (promptText: string, activeDosha: Dosha) => {
    setLoading(true);
    const res = await previewAyurCoach({
      prompt: promptText.trim(),
      dosha: activeDosha,
    });
    setLoading(false);
    if (res.ok) {
      setReply(res.data);
    }
  };

  useEffect(() => {
    void runPreview(question, dosha);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dosha]);

  const handleAsk = async (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    await runPreview(question, dosha);
  };

  const handleCapabilityClick = (cap: string) => {
    setQuestion(cap);
    void runPreview(cap, dosha);
  };

  return (
    <section
      id="ayurcoach"
      className="relative overflow-hidden bg-gradient-to-b from-[#040A07] via-[#07150E] to-[#040A07] px-6 py-14 sm:px-10 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Horizontal Split Matching Reference Frames 00:07 - 00:09 */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Deep Emerald Signature Anchor Panel with Luminous AI AyurCoach Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-emerald-300/25 bg-gradient-to-b from-[#0E4A36] to-[#07291E] p-8 shadow-2xl sm:p-10 lg:col-span-5"
          >
            <motion.img
              src="/images/ayoum/ayurcoach-ai.jpg"
              alt=""
              aria-hidden="true"
              animate={{ scale: [1, 1.05, 1], opacity: [0.26, 0.36, 0.26] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-14 bottom-4 h-72 w-72 object-contain mix-blend-screen"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.22em] text-emerald-200 uppercase">
                  {AYURCOACH_SECTION.eyebrow}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
                  {AYURCOACH_SECTION.availability}
                </span>
              </div>

              <h2 className="font-serif-luxury mt-5 text-4xl leading-tight font-medium text-[#F4F6F0] sm:text-5xl">
                {AYURCOACH_SECTION.headline}
              </h2>

              <p className="mt-8 text-xs font-semibold tracking-[0.2em] text-emerald-200/80 uppercase">
                {AYURCOACH_SECTION.capabilitiesLabel}
              </p>

              <ul className="mt-3 divide-y divide-white/12 border-t border-white/12">
                {AYURCOACH_SECTION.capabilities.map((cap, idx) => {
                  const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
                  return (
                    <li key={cap}>
                      <button
                        type="button"
                        onClick={() => handleCapabilityClick(cap)}
                        className="cursor-pointer group flex w-full items-center gap-3.5 py-3 text-left text-sm font-medium text-emerald-50 transition-colors hover:text-amber-200"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-amber-300 transition-colors group-hover:border-amber-300/50 group-hover:bg-amber-300/15">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span>{cap}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          {/* Right Live Interactive Neural Companion Bento Panel */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-[#07130D]/95 p-8 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-serif-luxury text-2xl font-medium text-[#F4F6F0]">
                    {AYURCOACH_SECTION.eyebrow}
                  </span>
                  <p className="mt-1 text-xs text-emerald-300">
                    {dosha} • {AYURCOACH_SECTION.availability}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {DOSHA_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setDosha(option)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                        dosha === option
                          ? 'bg-emerald-400 text-[#04140C]'
                          : 'border border-white/15 bg-[#040A07] text-[#B8CABF] hover:border-emerald-400/40'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleAsk} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="flex-1 rounded-2xl border border-white/15 bg-[#040A07] px-4 py-3.5 text-sm text-[#F4F6F0] focus:border-emerald-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-3.5 text-xs font-semibold tracking-wider text-[#04140C] uppercase transition-transform hover:scale-[1.02] hover:bg-emerald-300 disabled:opacity-60"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  Ask
                </button>
              </form>
            </div>

            <AnimatePresence mode="wait">
              {reply && (
                <motion.div
                  key={`${reply.doshaFocus}-${reply.summary.slice(0, 24)}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 flex flex-1 flex-col justify-between gap-5"
                >
                  <div className="rounded-2xl border border-emerald-400/20 bg-[#040A07]/90 p-5">
                    <p className="text-sm leading-relaxed text-[#F4F6F0]">{reply.summary}</p>
                  </div>

                  <div className="grid flex-1 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#040A07]/80 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                    <div className="p-5">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-emerald-300 uppercase">
                        Dinacharya guidance
                      </p>
                      <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#C7D8CD]">
                        {reply.dinacharyaTips.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-amber-300 uppercase">
                        Ritucharya recommendations
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#C7D8CD]">
                        {reply.ritucharyaNote}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
