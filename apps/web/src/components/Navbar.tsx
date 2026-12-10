import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { IntakeRole } from '@ayoum/shared';

interface NavbarProps {
  onOpenModal: (role: IntakeRole) => void;
}

const LEFT_LINKS = [
  { label: 'The Problem', href: '#problem' },
  { label: 'Roots', href: '#roots' },
  { label: 'ClinicOS', href: '#clinicos' },
  { label: 'AI AyurCoach', href: '#ayurcoach' },
  { label: 'Plant Points', href: '#plant-points' },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const compactPage = window.location.pathname !== '/full';
  const leftLinks = compactPage
    ? [
        { label: 'Founding Benefits', href: '#founding-benefits' },
        { label: 'Apply', href: '#founding-apply' },
      ]
    : LEFT_LINKS;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-botanical py-3 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10">
        {/* Left Navigation Links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {leftLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-xs font-medium tracking-[0.06em] text-[#D7E3DC]/80 transition-colors hover:text-emerald-300"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-emerald-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Centered Banyan / Brand Crest */}
        <a href="#home" className="group flex flex-col items-center text-center">
          <svg
            viewBox="0 0 44 22"
            className="-mb-1 h-4 w-8 transition-transform duration-500 group-hover:scale-110"
            fill="none"
          >
            <path d="M22 20 C16 14, 10 10, 4 6 C11 5, 18 9, 22 20 Z" fill="#34D399" />
            <path d="M22 20 C28 14, 34 10, 40 6 C33 5, 26 9, 22 20 Z" fill="#10B981" />
            <circle cx="22" cy="4" r="1.8" fill="#F5D061" />
          </svg>
          <span className="font-serif-luxury text-2xl font-bold tracking-tight text-[#F4F6F0] sm:text-[1.7rem]">
            AYO<span className="text-emerald-400">UM</span>
          </span>
        </a>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {!compactPage && (
            <a
              href="#network-effect"
              className="hidden text-xs font-medium tracking-[0.06em] text-[#D7E3DC]/80 hover:text-emerald-300 sm:inline-block"
            >
              Network Effect
            </a>
          )}
          {!compactPage && (
            <a
              href="#vision"
              className="hidden text-xs font-medium tracking-[0.06em] text-[#D7E3DC]/80 hover:text-emerald-300 sm:inline-block"
            >
              Global Vision
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenModal('vaidya')}
            className="cursor-pointer group relative hidden py-1 text-xs font-medium tracking-[0.06em] text-[#D7E3DC]/80 transition-colors hover:text-emerald-300 sm:inline-block"
          >
            Vaidyas
            <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-emerald-400 transition-transform duration-300 group-hover:scale-x-100" />
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('waitlist')}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-xs font-semibold text-[#04140C] shadow-[0_0_26px_rgba(52,211,153,0.4)] transition-all duration-300 hover:scale-[1.03] hover:bg-emerald-300"
          >
            Join Waitlist
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F4F6F0] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-emerald-400/20 bg-[#06130D]/95 p-5 shadow-2xl backdrop-blur-lg lg:hidden">
          <div className="flex flex-col gap-3">
            {[
              ...leftLinks,
              ...(!compactPage
                ? [
                    { label: 'Network Effect', href: '#network-effect' },
                    { label: 'Global Vision', href: '#vision' },
                  ]
                : []),
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 pb-2 text-xs font-semibold tracking-[0.14em] text-[#F4F6F0] uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
