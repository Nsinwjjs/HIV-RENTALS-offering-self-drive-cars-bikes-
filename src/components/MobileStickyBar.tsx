import { BUSINESS_INFO } from '../data/fleet';

export function MobileStickyBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden h-14 px-3 bg-charcoal/95 backdrop-blur-md border-t border-outline-variant flex items-center gap-2.5"
      aria-label="Quick contact actions"
    >
      <a
        href={BUSINESS_INFO.phoneHref}
        className="flex-1 h-10 rounded border border-outline-variant bg-surface-container text-pearl-white text-xs sm:text-sm font-semibold flex items-center justify-center whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
      >
        Call {BUSINESS_INFO.phoneDisplay}
      </a>
      <a
        href={BUSINESS_INFO.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 h-10 rounded bg-whatsapp-green text-on-whatsapp-green text-xs sm:text-sm font-semibold flex items-center justify-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pearl-white"
      >
        WhatsApp
      </a>
    </div>
  );
}
