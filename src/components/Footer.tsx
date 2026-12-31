import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/fleet';

export function Footer() {
  return (
    <footer
      id="location"
      className="bg-obsidian pb-20 md:pb-12 pt-12 md:pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
          <div className="md:col-span-7 flex flex-col gap-2.5">
            <h2 className="text-base md:text-lg font-semibold text-pearl-white tracking-wide">
              {BUSINESS_INFO.fullName}
            </h2>
            <p className="text-sm text-slate-muted max-w-md leading-relaxed">
              {BUSINESS_INFO.address}
            </p>
            <p className="text-xs text-champagne-gold font-medium">
              {BUSINESS_INFO.region}
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col gap-3 md:items-end">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 w-full sm:w-auto">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="py-2.5 px-4 min-h-[44px] rounded border border-outline-variant bg-surface-container hover:bg-surface-container-high text-center text-sm font-semibold text-pearl-white inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-champagne-light shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 min-h-[44px] rounded border border-outline-variant bg-surface-container hover:bg-surface-container-high text-center text-sm font-semibold text-pearl-white inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-champagne-light shrink-0" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-champagne-light hover:text-pearl-white inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Instagram · {BUSINESS_INFO.instagramHandle}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-muted">
          <p>© {new Date().getFullYear()} Shiv Self Drive Car &amp; Bike Rental Service.</p>
          <p>Sample fleet catalog — rates and availability confirmed on WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
