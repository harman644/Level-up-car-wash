import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Location', href: '#location' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand lockup */}
        <a
          href="#hero"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928] rounded"
        >
          <img
            src={BRAND.logoPath}
            alt="LEVELUP CAR WASH logo"
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-[#D6A928]/45"
          />
          <span className="font-display text-lg font-bold tracking-wide text-white sm:text-xl">
            LEVELUP <span className="text-[#D6A928]">CAR WASH</span>
          </span>
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-wide text-[#C8C8C8] transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928] rounded"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D6A928] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#D6A928] px-5 py-2.5 text-xs font-bold tracking-widest text-[#050505] transition-colors duration-200 hover:bg-[#E8C14D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            BOOK WASH
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D6A928]/35 text-white transition-colors hover:border-[#D6A928] hover:text-[#D6A928] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D6A928]/20 bg-[#0A0A0A] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-between border-b border-white/5 px-2 text-base font-medium text-[#C8C8C8] transition-colors hover:text-[#D6A928]"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-12 items-center justify-center rounded-sm bg-[#D6A928] px-5 py-3 text-sm font-bold tracking-widest text-[#050505] transition-colors hover:bg-[#E8C14D]"
            >
              BOOK YOUR WASH
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
