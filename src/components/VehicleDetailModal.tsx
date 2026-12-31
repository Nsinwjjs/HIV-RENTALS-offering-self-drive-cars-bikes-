import { useEffect } from 'react';
import { Check, MapPin, MessageCircle, X } from 'lucide-react';
import { type Vehicle, formatCurrencyINR } from '../data/fleet';
import { ResilientImage } from './ResilientImage';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSelectForInquiry: (vehicle: Vehicle) => void;
}

export function VehicleDetailModal({
  vehicle,
  onClose,
  onSelectForInquiry,
}: VehicleDetailModalProps) {
  useEffect(() => {
    if (!vehicle) return;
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
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
    >
      <div
        className="absolute inset-0 bg-obsidian/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full md:max-w-2xl max-h-[90vh] overflow-y-auto bg-charcoal border border-outline-variant rounded-t-xl md:rounded-lg shadow-2xl">
        <div className="relative aspect-video bg-obsidian overflow-hidden">
          <ResilientImage
            src={vehicle.imageUrl}
            alt={vehicle.imageAlt}
            fallbackLabel={vehicle.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="absolute top-3 right-3 w-11 h-11 rounded bg-obsidian/80 border border-outline-variant text-pearl-white flex items-center justify-center hover:bg-charcoal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 md:p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div>
              <p className="text-xs text-champagne-light font-semibold">{vehicle.category}</p>
              <h2
                id="vehicle-modal-title"
                className="font-display text-2xl font-semibold text-pearl-white mt-0.5"
              >
                {vehicle.name}
              </h2>
            </div>
            <div className="sm:text-right">
              <p className="font-mono text-lg font-medium text-champagne-light tabular-nums">
                {formatCurrencyINR(vehicle.pricePerDay)}/day
              </p>
              <p className="text-xs text-slate-muted">Sample daily rate</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-metallic-silver">{vehicle.description}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-outline-variant text-sm">
            <div>
              <dt className="text-xs text-slate-muted">Capacity</dt>
              <dd className="text-pearl-white font-medium mt-0.5">{vehicle.capacity}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-muted">Transmission</dt>
              <dd className="text-pearl-white font-medium mt-0.5">{vehicle.transmission}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-muted">Fuel Policy</dt>
              <dd className="text-pearl-white font-medium mt-0.5">{vehicle.fuelNote}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-pearl-white">Highlights</h3>
            <ul className="flex flex-col gap-2">
              {vehicle.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-muted">
                  <Check className="w-4 h-4 text-champagne-light shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2.5 p-3.5 rounded bg-surface-container border border-outline-variant text-xs text-slate-muted">
            <MapPin className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="text-pearl-white font-medium">Recommended routes: </span>
              {vehicle.idealRoute}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                onSelectForInquiry(vehicle);
                onClose();
              }}
              className="flex-1 py-3 px-5 min-h-[44px] rounded bg-champagne-gold hover:bg-champagne-light text-on-primary-container text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Select for WhatsApp Inquiry</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 min-h-[44px] rounded border border-outline-variant bg-surface-container hover:bg-surface-container-high text-pearl-white text-sm font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
