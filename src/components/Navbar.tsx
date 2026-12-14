import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrixonCrestLogo } from './BrixonCrestLogo';
import { COMPANY_NAME } from '../data/companyData';

interface NavbarProps {
  onRequestEstimate: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onRequestEstimate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onRequestEstimate();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0D0F13]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single-line, zero subtitle or pill clutter) */}
        <a
          href="#top"
          className="flex items-center gap-3 text-white hover:text-[#E6C77A] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99B44] rounded-sm"
        >
          <BrixonCrestLogo variant="compact" className="w-7 h-9 shrink-0" />
          <span className="font-[var(--font-display)] text-lg font-semibold tracking-tight">
            {COMPANY_NAME}
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-300 hover:text-white hover:underline underline-offset-8 decoration-[#C99B44] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99B44] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestEstimate}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#0D0F13] bg-[#D4A64E] hover:bg-[#E5BA65] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E1A4]"
          >
            Request Estimate
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-neutral-200 hover:text-white border border-white/15 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99B44]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0D0F13] border-b border-white/10 px-6 py-4 space-y-3">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-2.5 text-sm font-medium text-neutral-200 hover:text-white border-b border-white/5 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleCtaClick}
            className="w-full py-3 px-4 text-sm font-semibold text-[#0D0F13] bg-[#D4A64E] hover:bg-[#E5BA65] rounded-md transition-colors cursor-pointer"
          >
            Request Estimate
          </button>
        </div>
      )}
    </header>
  );
};
