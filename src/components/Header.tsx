import { Car, Menu, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/fleet';

interface HeaderProps {
  onOpenMenu: () => void;
}

export function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-charcoal/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand wordmark (single-line, zero subtitle clutter on desktop header) */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light rounded"
        >
          <span className="w-8 h-8 md:w-9 md:h-9 rounded border border-champagne-gold/60 bg-surface-container flex items-center justify-center text-champagne-light shrink-0">
            <Car className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
          </span>
          <span className="font-body text-sm md:text-base font-semibold tracking-wider text-pearl-white whitespace-nowrap">
            {BUSINESS_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-muted"
        >
          <a
            href="#hero"
            className="hover:text-pearl-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-champagne-light"
          >
            Home
          </a>
          <a
            href="#fleet"
            className="hover:text-pearl-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-champagne-light"
          >
            Fleet
          </a>
          <a
            href="#guide"
            className="hover:text-pearl-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-champagne-light"
          >
            Rental Guide
          </a>
          <a
            href="#booking"
            className="hover:text-pearl-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-champagne-light"
          >
            Booking
          </a>
          <a
            href="#location"
            className="hover:text-pearl-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-champagne-light"
          >
            Location
          </a>
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) / Compact Call + Menu (Mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#booking"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded bg-champagne-gold hover:bg-champagne-light text-on-primary-container text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
          >
            Book Now
          </a>

          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call Shiv Rentals at ${BUSINESS_INFO.phoneDisplay}`}
            className="md:hidden w-11 h-11 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-champagne-light hover:bg-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="md:hidden w-11 h-11 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-pearl-white hover:bg-surface-container-high transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
