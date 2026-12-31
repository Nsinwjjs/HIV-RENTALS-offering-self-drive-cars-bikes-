import { MessageCircle } from 'lucide-react';
import {
  FILTER_TABS,
  type FilterCategory,
  type Vehicle,
  formatCurrencyINR,
} from '../data/fleet';
import { ResilientImage } from './ResilientImage';

interface FleetSectionProps {
  vehicles: Vehicle[];
  activeCategory: FilterCategory;
  onCategoryChange: (category: FilterCategory) => void;
  onSelectVehicleForInquiry: (vehicle: Vehicle) => void;
  onInspectVehicle: (vehicle: Vehicle) => void;
}

export function FleetSection({
  vehicles,
  activeCategory,
  onCategoryChange,
  onSelectVehicleForInquiry,
  onInspectVehicle,
}: FleetSectionProps) {
  const filteredVehicles = vehicles.filter(
    (vehicle) => activeCategory === 'all' || vehicle.category === activeCategory
  );

  return (
    <section
      id="fleet"
      className="border-b border-outline-variant bg-obsidian py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-champagne-light">
              Vehicle Showroom
            </p>
            <h2 className="font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-semibold text-pearl-white mt-1.5 text-balance">
              Sample Fleet Catalog
            </h2>
            <p className="text-sm md:text-base text-slate-muted mt-2">
              Sample data only. Confirm exact model, rate, and availability on WhatsApp.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Fleet categories"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 min-h-[40px] rounded text-xs md:text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light ${
                    isSelected
                      ? 'bg-champagne-gold text-on-primary-container'
                      : 'bg-surface-container text-slate-muted hover:text-pearl-white hover:bg-surface-container-high border border-outline-variant'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredVehicles.length === 0 ? (
          <div className="border border-outline-variant rounded-md bg-charcoal p-10 text-center flex flex-col items-center gap-3">
            <p className="text-base font-medium text-pearl-white">
              No vehicles match this category right now.
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className="px-4 py-2 rounded bg-champagne-gold text-on-primary-container text-sm font-semibold"
            >
              Show All Vehicles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {filteredVehicles.map((vehicle) => (
              <article
                key={vehicle.id}
                className="group bg-surface-container border border-outline-variant rounded-md overflow-hidden flex flex-col transition-colors duration-150 hover:border-champagne-gold/50"
              >
                <button
                  type="button"
                  onClick={() => onInspectVehicle(vehicle)}
                  aria-label={`View details for ${vehicle.name}`}
                  className="aspect-video w-full overflow-hidden bg-charcoal block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-champagne-light"
                >
                  <ResilientImage
                    src={vehicle.imageUrl}
                    alt={vehicle.imageAlt}
                    fallbackLabel={vehicle.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-4 md:p-5 flex-1 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-muted mb-1">{vehicle.category}</p>
                      <h3 className="text-lg font-semibold text-pearl-white leading-snug">
                        {vehicle.name}
                      </h3>
                    </div>
                    <span className="font-mono text-sm md:text-base font-medium text-champagne-light tabular-nums whitespace-nowrap shrink-0">
                      {formatCurrencyINR(vehicle.pricePerDay)}/day
                    </span>
                  </div>

                  <p className="text-sm text-slate-muted">{vehicle.specs}</p>

                  <div className="mt-auto pt-2 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectVehicleForInquiry(vehicle)}
                      className="flex-1 py-2.5 px-4 min-h-[44px] rounded bg-champagne-gold hover:bg-champagne-light text-on-primary-container text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Inquire on WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectVehicle(vehicle)}
                      className="py-2.5 px-4 min-h-[44px] rounded border border-outline-variant bg-charcoal hover:bg-surface-container-high text-pearl-white text-sm font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
