import { MessageCircle, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/fleet';
import { ResilientImage } from './ResilientImage';

const SERVICE_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Railway Station Pickup',
    description: 'Steps from Abu Road Railway Station in Railway Colony.',
  },
  {
    index: '02',
    title: 'Mount Abu Hill Routes',
    description: 'SUVs, sedans, cruisers, and scooters suited for the ghat climb.',
  },
  {
    index: '03',
    title: 'Flexible Self-Drive',
    description: 'Explore Nakki Lake, Guru Shikhar, and Ambaji on your schedule.',
  },
  {
    index: '04',
    title: 'Direct Confirmation',
    description: 'Verify exact model, daily rate, and availability on WhatsApp.',
  },
] as const;

export function HeroSection() {
  return (
    <section id="hero" className="border-b border-outline-variant bg-obsidian">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={BUSINESS_INFO.heroImage}
            alt={BUSINESS_INFO.heroImageAlt}
            fallbackLabel="Abu Road & Mount Abu Self Drive"
            className="w-full h-full object-cover object-center opacity-55 md:opacity-60"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/35 md:bg-gradient-to-r md:from-obsidian/95 md:via-obsidian/70 md:to-obsidian/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-24 lg:py-28">
          <div className="max-w-2xl flex flex-col gap-5 md:gap-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm text-pearl-white">
              <span className="inline-flex items-center gap-1.5 text-champagne-light font-semibold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-champagne-light" aria-hidden="true" />
                {BUSINESS_INFO.ratingText}
              </span>
              <span className="text-slate-muted" aria-hidden="true">
                ·
              </span>
              <span className="text-pearl-white/90">{BUSINESS_INFO.reviewCountText}</span>
              <span className="text-slate-muted hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-champagne-light font-medium hidden sm:inline">
                {BUSINESS_INFO.region}
              </span>
            </div>

            <h1 className="font-display text-[32px] leading-[38px] sm:text-5xl sm:leading-[1.1] lg:text-[56px] lg:leading-[62px] tracking-tight font-semibold text-pearl-white text-balance">
              Your Journey. Your Ride. Your Freedom.
            </h1>

            <p className="text-sm md:text-base leading-relaxed text-metallic-silver max-w-xl text-pretty">
              Premium self-drive cars, bikes, and scooters near Abu Road Railway Station &amp;
              Mount Abu.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <a
                href="#fleet"
                className="w-full sm:w-auto px-6 py-3 rounded bg-champagne-gold hover:bg-champagne-light text-on-primary-container font-semibold text-sm text-center transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
              >
                Explore Our Fleet
              </a>
              <a
                href="#booking"
                className="w-full sm:w-auto px-6 py-3 rounded border border-outline-variant bg-charcoal/85 hover:bg-surface-container-high text-pearl-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
              >
                <MessageCircle
                  className="w-4 h-4 text-whatsapp-green shrink-0"
                  aria-hidden="true"
                />
                <span>Book on WhatsApp</span>
              </a>
            </div>

            <p className="text-xs text-slate-muted sm:hidden">{BUSINESS_INFO.region}</p>
          </div>
        </div>
      </div>

      {/* Full-width 4-column service strip below hero */}
      <div className="border-t border-outline-variant bg-charcoal/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-outline-variant">
          {SERVICE_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.index}
              className={`py-5 md:py-6 flex flex-col gap-1.5 ${
                idx % 2 === 1 ? 'pl-4 md:pl-6 border-l border-outline-variant lg:border-l-0' : 'pr-4 md:pr-6'
              } ${idx > 0 ? 'lg:pl-6' : ''}`}
            >
              <span className="font-mono text-xs text-champagne-gold tabular-nums">
                {item.index}
              </span>
              <h2 className="text-sm font-semibold text-pearl-white">{item.title}</h2>
              <p className="text-xs leading-relaxed text-slate-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
