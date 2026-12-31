const RENTAL_STEPS = [
  {
    step: '01',
    title: 'Choose Your Vehicle Category',
    body: 'Browse sample SUVs, touring sedans, cruiser bikes, and automatic scooters tailored for city rides and Mount Abu hill climbs.',
  },
  {
    step: '02',
    title: 'Share Dates on WhatsApp',
    body: 'Submit the inquiry form with your travel dates and phone number to prepare a ready-to-send WhatsApp message directly to the owner.',
  },
  {
    step: '03',
    title: 'Confirm Model & Pickup',
    body: 'Bookings are confirmed only after the owner verifies real-time availability, exact model, total tariff, and pickup point near Abu Road Railway Station.',
  },
] as const;

const REQUIRED_DOCUMENTS = [
  'Valid original Indian Driving License (matching vehicle class)',
  'Government photo ID proof (Aadhaar / Passport / Voter ID)',
  'Refundable security deposit terms confirmed on WhatsApp',
] as const;

export function RentalGuideSection() {
  return (
    <section
      id="guide"
      className="border-b border-outline-variant bg-obsidian py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <p className="text-xs font-semibold tracking-wider text-champagne-light">
            Before You Ride
          </p>
          <h2 className="font-display text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-semibold text-pearl-white text-balance">
            Simple Pickup Near Abu Road Railway Station
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-slate-muted">
            Arriving by train or heading up the Aravalli ghat road to Mount Abu? Every rental is
            coordinated directly with the owner so there are no hidden middlemen.
          </p>

          <div className="pt-4 border-t border-outline-variant flex flex-col gap-2.5">
            <h3 className="text-sm font-semibold text-pearl-white">
              Standard Documents to Carry
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-slate-muted">
              {REQUIRED_DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <span className="text-champagne-gold mt-0.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-outline-variant border-y border-outline-variant">
          {RENTAL_STEPS.map((item) => (
            <div key={item.step} className="py-6 flex items-start gap-5">
              <span className="font-mono text-sm text-champagne-light tabular-nums pt-0.5 shrink-0">
                {item.step}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base md:text-lg font-semibold text-pearl-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-muted">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
