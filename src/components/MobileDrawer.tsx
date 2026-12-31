import { useEffect } from 'react';
import { ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/fleet';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div
        className="absolute inset-0 bg-obsidian/85 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-charcoal border-l border-outline-variant flex flex-col justify-between shadow-2xl">
        <div>
          <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant">
            <h2 className="font-body text-lg font-semibold text-pearl-white">Menu</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-11 h-11 inline-flex items-center justify-center rounded border border-outline-variant text-pearl-white hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="p-6 flex flex-col gap-1" aria-label="Mobile menu links">
            <a
              href="#hero"
              onClick={onClose}
              className="py-3 text-base font-medium text-pearl-white hover:text-champagne-light border-b border-outline-variant/60 transition-colors"
            >
              Home
            </a>
            <a
              href="#fleet"
              onClick={onClose}
              className="py-3 text-base font-medium text-pearl-white hover:text-champagne-light border-b border-outline-variant/60 transition-colors"
            >
              Fleet Showroom
            </a>
            <a
              href="#guide"
              onClick={onClose}
              className="py-3 text-base font-medium text-pearl-white hover:text-champagne-light border-b border-outline-variant/60 transition-colors"
            >
              Rental Guide
            </a>
            <a
              href="#booking"
              onClick={onClose}
              className="py-3 text-base font-medium text-pearl-white hover:text-champagne-light border-b border-outline-variant/60 transition-colors"
            >
              WhatsApp Booking
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="py-3 text-base font-medium text-champagne-light inline-flex items-center justify-between transition-colors"
            >
              <span>Instagram</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="p-6 border-t border-outline-variant bg-obsidian/50 flex flex-col gap-3">
          <p className="text-xs text-slate-muted leading-relaxed">
            {BUSINESS_INFO.region}
            <br />
            {BUSINESS_INFO.address}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={onClose}
              className="py-2.5 px-3 rounded border border-outline-variant bg-surface-container text-pearl-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-champagne-light" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="py-2.5 px-3 rounded border border-outline-variant bg-surface-container text-pearl-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-champagne-light" aria-hidden="true" />
              Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
