import { ArrowUp, BrainCircuit, Building2, MessageCircle } from 'lucide-react';
import {
  AYURCOACH_SECTION,
  CLINICOS_SECTION,
  FINAL_REVEAL_SECTION,
  HERO_CONTENT,
} from '../data/ayoumData';

const ECOSYSTEM_LINKS = [
  { label: 'The Roots of the Ecosystem', href: '#roots' },
  { label: 'Ayoum ClinicOS', href: '#clinicos' },
  { label: 'AI AyurCoach', href: '#ayurcoach' },
  { label: 'Plant Point Economy', href: '#plant-points' },
  { label: 'Global Vision', href: '#vision' },
];

export function Footer() {
  const compactPage = window.location.pathname !== '/full';
  const ecosystemLinks = compactPage
    ? [
        { label: 'Founding Benefits', href: '#founding-benefits' },
        { label: 'Apply', href: '#founding-apply' },
      ]
    : ECOSYSTEM_LINKS;

  return (
    <footer
      className={`relative overflow-hidden border-t border-white/10 bg-[#030806] px-6 sm:px-10 ${
        compactPage ? 'py-3' : 'pt-16 pb-10'
      }`}
    >
      {!compactPage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-48 w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.12),transparent_70%)] blur-2xl"
        />
      )}

      {compactPage ? (
        <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4">
          <p className="overflow-hidden text-ellipsis whitespace-nowrap text-xs text-[#9BB0A3]">
            © {new Date().getFullYear()} {FINAL_REVEAL_SECTION.brand} ·{' '}
            {FINAL_REVEAL_SECTION.closingFooterLine.replace('AYOUM - ', '')}
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#07130D] text-emerald-300 transition-colors hover:border-emerald-400"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : (
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-12">
          {/* Brand Column with Logo Crest & Name */}
          <div className="lg:col-span-5">
            <a href="#home" className="group inline-flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/25 bg-[#07130D] shadow-[0_0_24px_rgba(52,211,153,0.16)] transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 44 28" className="h-6 w-8" fill="none" aria-hidden="true">
                  <path d="M22 25 C16 19, 10 15, 4 11 C11 10, 18 14, 22 25 Z" fill="#34D399" />
                  <path d="M22 25 C28 19, 34 15, 40 11 C33 10, 26 14, 22 25 Z" fill="#10B981" />
                  <circle cx="22" cy="6" r="2.6" fill="#F5D061" />
                </svg>
              </span>
              <div>
                <span className="font-serif-luxury block text-3xl font-bold tracking-[0.16em] text-[#F4F6F0]">
                  AYO<span className="text-emerald-400">UM</span>
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-emerald-300/80 uppercase">
                  {FINAL_REVEAL_SECTION.tagline}
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B8CABF]">
              {HERO_CONTENT.subheadline}
            </p>

            <p className="mt-4 text-xs font-medium text-amber-200/90">
              {FINAL_REVEAL_SECTION.subheadline}
            </p>
          </div>

          {/* Ecosystem Navigation Links */}
          <div className={compactPage ? 'lg:col-span-7' : 'lg:col-span-3'}>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-emerald-300 uppercase">
              {FINAL_REVEAL_SECTION.brand}
            </p>
            <ul className="mt-4 space-y-2.5">
              {ecosystemLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-[#C7D8CD] transition-colors hover:text-emerald-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-400/70" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Ecosystem Platforms */}
          {!compactPage && (
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-amber-300 uppercase">
                {FINAL_REVEAL_SECTION.tagline}
              </p>
              <div className="mt-4 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#07130D]/75">
                <a
                  href="#roots"
                  className="flex items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-emerald-400/8"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <p className="text-xs font-semibold text-[#F4F6F0]">WhatsApp Wellness Network</p>
                    <p className="mt-0.5 text-[11px] text-[#9BB0A3]">No app required. Just WhatsApp.</p>
                  </div>
                </a>

                <a
                  href="#clinicos"
                  className="flex items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-emerald-400/8"
                >
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <div>
                    <p className="text-xs font-semibold text-[#F4F6F0]">
                      {CLINICOS_SECTION.productName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#9BB0A3]">{CLINICOS_SECTION.subheadline}</p>
                  </div>
                </a>

                <a
                  href="#ayurcoach"
                  className="flex items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-emerald-400/8"
                >
                  <BrainCircuit className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <p className="text-xs font-semibold text-[#F4F6F0]">{AYURCOACH_SECTION.eyebrow}</p>
                    <p className="mt-0.5 text-[11px] text-[#9BB0A3]">
                      {AYURCOACH_SECTION.headline} {AYURCOACH_SECTION.availability}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Signature & Back-to-Top Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#9BB0A3]">{FINAL_REVEAL_SECTION.closingFooterLine}</p>
          <div className="flex items-center gap-5">
            <span className="text-xs text-[#6B8073]">
              © {new Date().getFullYear()} {FINAL_REVEAL_SECTION.brand}
            </span>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#07130D] text-emerald-300 transition-colors hover:border-emerald-400"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
      )}
    </footer>
  );
}
