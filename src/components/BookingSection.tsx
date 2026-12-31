import { type FormEvent, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  BOOKING_CATEGORIES,
  BUSINESS_INFO,
  FLEET_VEHICLES,
  PICKUP_LOCATIONS,
  type VehicleCategory,
  buildWhatsAppInquiryUrl,
  calculateDaysInclusive,
  formatCurrencyINR,
  formatWhatsAppInquiryMessage,
} from '../data/fleet';

interface BookingSectionProps {
  selectedCategory: VehicleCategory;
  onCategoryChange: (category: VehicleCategory) => void;
  selectedVehicleName: string;
  onClearVehicle: () => void;
}

interface FormErrors {
  customerName?: string;
  phone?: string;
  pickupDate?: string;
  returnDate?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  selectedCategory,
  onCategoryChange,
  selectedVehicleName,
  onClearVehicle,
}: BookingSectionProps) {
  const todayIso = useMemo(() => getTodayIso(), []);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupLocation, setPickupLocation] = useState<string>(PICKUP_LOCATIONS[0]);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const dayCount = useMemo(
    () => calculateDaysInclusive(pickupDate, returnDate),
    [pickupDate, returnDate]
  );

  const estimatedVehicle = useMemo(() => {
    if (selectedVehicleName) {
      const exact = FLEET_VEHICLES.find((v) => v.name === selectedVehicleName);
      if (exact) return exact;
    }
    return FLEET_VEHICLES.find((v) => v.category === selectedCategory) ?? null;
  }, [selectedCategory, selectedVehicleName]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!pickupDate) {
      nextErrors.pickupDate = 'Select a pickup date.';
    }
    if (!returnDate) {
      nextErrors.returnDate = 'Select a return date.';
    } else if (pickupDate && returnDate < pickupDate) {
      nextErrors.returnDate = 'Return date must be on or after pickup date.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const payload = {
      customerName,
      phone,
      category: selectedCategory,
      vehicleName: selectedVehicleName || undefined,
      pickupLocation,
      pickupDate,
      returnDate,
      notes: notes.trim() || undefined,
    };
    const message = formatWhatsAppInquiryMessage(payload);
    const whatsappUrl = buildWhatsAppInquiryUrl(payload);
    setSubmittedPayload({ message, whatsappUrl });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking"
      className="border-b border-outline-variant bg-charcoal py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left info column */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-champagne-light">
              WhatsApp Inquiry
            </p>
            <h2 className="font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] font-semibold text-pearl-white mt-1.5 text-balance">
              Book Your Ride
            </h2>
            <p className="text-sm md:text-base text-slate-muted mt-2">
              Confirmed only after owner verifies availability on WhatsApp.
            </p>
          </div>

          <div className="border-t border-outline-variant pt-5 flex flex-col gap-4 text-sm">
            <div className="flex items-start gap-3">
              <Phone
                className="w-4 h-4 text-champagne-light shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-muted">Direct Phone &amp; WhatsApp</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono text-pearl-white hover:text-champagne-light tabular-nums transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="w-4 h-4 text-champagne-light shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-muted">Pickup Hub</p>
                <p className="text-pearl-white leading-relaxed">{BUSINESS_INFO.address}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={BUSINESS_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 min-h-[44px] rounded bg-whatsapp-green hover:bg-whatsapp-green/90 text-on-whatsapp-green text-xs md:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 min-h-[44px] rounded border border-outline-variant bg-surface-container hover:bg-surface-container-high text-pearl-white text-xs md:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Open Maps</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right form / confirmation column */}
        <div className="lg:col-span-7 bg-obsidian border border-outline-variant rounded-md p-5 md:p-7">
          {submittedPayload ? (
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-success/15 border border-success/40 text-success flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-pearl-white">
                    Your WhatsApp Inquiry Is Ready
                  </h3>
                  <p className="text-sm text-slate-muted mt-0.5">
                    Tap the button below to send your pre-filled inquiry to{' '}
                    <span className="font-mono text-pearl-white tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                    .
                  </p>
                </div>
              </div>

              <div className="bg-surface-container border border-outline-variant rounded p-4">
                <p className="text-xs font-semibold text-champagne-light mb-2">
                  Message Preview
                </p>
                <pre className="whitespace-pre-wrap font-mono text-xs md:text-sm leading-relaxed text-pearl-white/90">
                  {submittedPayload.message}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={submittedPayload.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-5 min-h-[44px] rounded bg-whatsapp-green hover:bg-whatsapp-green/90 text-on-whatsapp-green text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="py-3 px-4 min-h-[44px] rounded border border-outline-variant bg-surface-container hover:bg-surface-container-high text-pearl-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedPayload(null)}
                className="self-start text-xs font-medium text-slate-muted hover:text-pearl-white inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit Inquiry Details</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {selectedVehicleName ? (
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded bg-surface-container border border-champagne-gold/40 text-sm">
                  <div className="min-w-0">
                    <span className="text-xs text-champagne-light block">Preferred Vehicle</span>
                    <span className="text-pearl-white font-medium truncate block">
                      {selectedVehicleName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearVehicle}
                    className="text-xs text-slate-muted hover:text-pearl-white whitespace-nowrap shrink-0 underline underline-offset-2"
                  >
                    Clear
                  </button>
                </div>
              ) : null}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-name"
                    className="text-xs font-semibold text-metallic-silver"
                  >
                    Your Name *
                  </label>
                  <input
                    id="booking-name"
                    name="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(event) => {
                      setCustomerName(event.target.value);
                      if (errors.customerName) {
                        setErrors((prev) => ({ ...prev, customerName: undefined }));
                      }
                    }}
                    placeholder="Your Name *"
                    className={`rounded bg-charcoal border px-3.5 py-3 text-sm text-pearl-white placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-champagne-light ${
                      errors.customerName ? 'border-red-400' : 'border-outline-variant'
                    }`}
                  />
                  {errors.customerName ? (
                    <span className="text-xs text-red-400">{errors.customerName}</span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-phone"
                    className="text-xs font-semibold text-metallic-silver"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="Phone Number *"
                    className={`rounded bg-charcoal border px-3.5 py-3 text-sm text-pearl-white placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-champagne-light ${
                      errors.phone ? 'border-red-400' : 'border-outline-variant'
                    }`}
                  />
                  {errors.phone ? (
                    <span className="text-xs text-red-400">{errors.phone}</span>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-category"
                    className="text-xs font-semibold text-metallic-silver"
                  >
                    Vehicle Category
                  </label>
                  <select
                    id="booking-category"
                    name="category"
                    value={selectedCategory}
                    onChange={(event) => {
                      onCategoryChange(event.target.value as VehicleCategory);
                      if (selectedVehicleName) onClearVehicle();
                    }}
                    className="rounded bg-charcoal border border-outline-variant px-3.5 py-3 text-sm text-pearl-white focus:outline-none focus:ring-2 focus:ring-champagne-light"
                  >
                    {BOOKING_CATEGORIES.map((category) => (
                      <option key={category} value={category} className="bg-charcoal text-pearl-white">
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-pickup-point"
                    className="text-xs font-semibold text-metallic-silver"
                  >
                    Pickup Location
                  </label>
                  <select
                    id="booking-pickup-point"
                    name="pickupLocation"
                    value={pickupLocation}
                    onChange={(event) => setPickupLocation(event.target.value)}
                    className="rounded bg-charcoal border border-outline-variant px-3.5 py-3 text-sm text-pearl-white focus:outline-none focus:ring-2 focus:ring-champagne-light"
                  >
                    {PICKUP_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc} className="bg-charcoal text-pearl-white">
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-pickup-date"
                    className="text-xs font-semibold text-metallic-silver"
                  >
                    Pickup Date *
                  </label>
                  <input
                    id="booking-pickup-date"
                    name="pickupDate"
                    type="date"
                    min={todayIso}
                    required
                    value={pickupDate}
                    onChange={(event) => {
                      setPickupDate(event.target.value);
                      if (returnDate && event.target.value > returnDate) {
                        setReturnDate(event.target.value);
                      }
                      if (errors.pickupDate) {
                        setErrors((prev) => ({ ...prev, pickupDate: undefined }));
                      }
                    }}
                    className={`rounded bg-charcoal border px-3 py-3 text-sm text-pearl-white focus:outline-none focus:ring-2 focus:ring-champagne-light ${
                      errors.pickupDate ? 'border-red-400' : 'border-outline-variant'
                    }`}
                  />
                  {errors.pickupDate ? (
                    <span className="text-xs text-red-400">{errors.pickupDate}</span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-return-date"
                    className="text-xs font-semibold text-metallic-silver"
                  >
                    Return Date *
                  </label>
                  <input
                    id="booking-return-date"
                    name="returnDate"
                    type="date"
                    min={pickupDate || todayIso}
                    required
                    value={returnDate}
                    onChange={(event) => {
                      setReturnDate(event.target.value);
                      if (errors.returnDate) {
                        setErrors((prev) => ({ ...prev, returnDate: undefined }));
                      }
                    }}
                    className={`rounded bg-charcoal border px-3 py-3 text-sm text-pearl-white focus:outline-none focus:ring-2 focus:ring-champagne-light ${
                      errors.returnDate ? 'border-red-400' : 'border-outline-variant'
                    }`}
                  />
                  {errors.returnDate ? (
                    <span className="text-xs text-red-400">{errors.returnDate}</span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-notes"
                  className="text-xs font-semibold text-metallic-silver"
                >
                  Additional Notes (Optional)
                </label>
                <input
                  id="booking-notes"
                  name="notes"
                  type="text"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Train arrival time, extra helmets, child seat..."
                  className="rounded bg-charcoal border border-outline-variant px-3.5 py-3 text-sm text-pearl-white placeholder:text-slate-muted focus:outline-none focus:ring-2 focus:ring-champagne-light"
                />
              </div>

              {dayCount > 0 && estimatedVehicle ? (
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded bg-surface-container border border-outline-variant text-xs md:text-sm">
                  <span className="text-slate-muted">
                    Estimated sample ({dayCount} {dayCount === 1 ? 'day' : 'days'})
                  </span>
                  <span className="font-mono font-medium text-champagne-light tabular-nums">
                    {formatCurrencyINR(estimatedVehicle.pricePerDay * dayCount)}
                  </span>
                </div>
              ) : null}

              <button
                type="submit"
                className="w-full py-3.5 px-5 min-h-[48px] mt-1 rounded bg-champagne-gold hover:bg-champagne-light text-on-primary-container font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-light"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open WhatsApp Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
