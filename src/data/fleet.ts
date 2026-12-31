export type VehicleCategory = 'Self Drive Cars' | 'SUVs' | 'Premium Cars' | 'Bikes' | 'Scooters';

export type FilterCategory = 'all' | 'Self Drive Cars' | 'SUVs' | 'Bikes' | 'Scooters';

export interface Vehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  pricePerDay: number;
  specs: string;
  transmission: string;
  capacity: string;
  fuelNote: string;
  idealRoute: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

export const BUSINESS_INFO = {
  shortName: 'SHIV RENTALS',
  fullName: 'SHIV SELF DRIVE CAR & BIKE RENTAL SERVICE',
  region: 'Abu Road · Mount Abu',
  address: 'Railway Station, Railway Colony, Abu Road, Rajasthan 307026',
  phoneDisplay: '+91 72650 14908',
  phoneHref: 'tel:+917265014908',
  whatsappNumber: '917265014908',
  whatsappBaseUrl: 'https://wa.me/917265014908',
  mapsUrl:
    'https://maps.google.com/?q=Railway+Station,+Railway+Colony,+Abu+Road,+Rajasthan+307026',
  instagramUrl: 'https://www.instagram.com/shiv_self_car_rent_abu_mount/',
  instagramHandle: '@shiv_self_car_rent_abu_mount',
  ratingText: '4.9 / 5',
  reviewCountText: '22 Owner-Supplied Reviews',
  heroImage: '/src/assets/images/hero_mount_abu_suv_1798702720191.jpg',
  heroImageAlt: 'Dark luxury 4x4 SUV overlooking misty Aravalli hills near Mount Abu at dusk',
} as const;

export const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Self Drive Cars', label: 'Cars' },
  { id: 'SUVs', label: 'SUVs' },
  { id: 'Bikes', label: 'Bikes' },
  { id: 'Scooters', label: 'Scooters' },
];

export const BOOKING_CATEGORIES: VehicleCategory[] = [
  'Self Drive Cars',
  'SUVs',
  'Premium Cars',
  'Bikes',
  'Scooters',
];

export const PICKUP_LOCATIONS = [
  'Abu Road Railway Station',
  'Mount Abu (Nakki Lake / Main Market)',
  'Custom Location (Confirm on WhatsApp)',
] as const;

export const FLEET_VEHICLES: Vehicle[] = [
  {
    id: 'hill-ready-suv',
    name: 'Hill-Ready 4x4 SUV (Sample)',
    category: 'SUVs',
    pricePerDay: 3500,
    specs: '5-7 Seats · Manual/Auto',
    transmission: 'Manual / Automatic',
    capacity: '5–7 Seats',
    fuelNote: 'Diesel / Petrol · Self-fuel policy',
    idealRoute: 'Abu Road to Mount Abu Ghat, Guru Shikhar & Ambaji',
    description:
      'Built for confident climbs on the winding Aravalli ghat road to Mount Abu with generous luggage room for families and groups.',
    highlights: [
      'High ground clearance for hill bends and scenic overlooks',
      'Spacious cabin with rear air-conditioning vents',
      'Ideal for family trips arriving at Abu Road Railway Station',
    ],
    imageUrl: '/src/assets/images/fleet_suv_4x4_1798702722361.jpg',
    imageAlt: 'Matte charcoal hill-ready 4x4 SUV parked on a misty mountain road at twilight',
  },
  {
    id: 'touring-compact-sedan',
    name: 'Touring Compact Sedan (Sample)',
    category: 'Self Drive Cars',
    pricePerDay: 2200,
    specs: '5 Seats · Manual',
    transmission: 'Manual',
    capacity: '5 Seats',
    fuelNote: 'Petrol · Self-fuel policy',
    idealRoute: 'Highway transfers, Ambaji Temple & Mount Abu sightseeing',
    description:
      'Comfortable and efficient touring sedan suited for couples and small families seeking smooth highway and hillside driving.',
    highlights: [
      'Refined ride quality for longer regional drives',
      'Generous boot space for weekend luggage',
      'Easy pickup near Railway Colony, Abu Road',
    ],
    imageUrl: '/src/assets/images/fleet_sedan_compact_1798702720998.jpg',
    imageAlt: 'Metallic gunmetal touring compact sedan parked at a hillside overlook at dusk',
  },
  {
    id: 'aravalli-touring-cruiser',
    name: 'Aravalli Touring Cruiser (Sample)',
    category: 'Bikes',
    pricePerDay: 1100,
    specs: '2 Riders · 5-Speed',
    transmission: '5-Speed Manual',
    capacity: '2 Riders',
    fuelNote: 'Petrol · Self-fuel policy',
    idealRoute: 'Mount Abu hill climb, Sunset Point & Toad Rock loop',
    description:
      'Relaxed-ergonomics touring motorcycle ideal for riders exploring the sweeping hairpins and scenic viewpoints around Mount Abu.',
    highlights: [
      'Torquey mid-range for steady uphill cruising',
      'Comfortable pillion seating for two-rider trips',
      'Helmet availability confirmed via WhatsApp',
    ],
    imageUrl: '/src/assets/images/fleet_bike_cruiser_1798702721000.jpg',
    imageAlt: 'Matte black and brushed chrome touring cruiser motorcycle at sunset over the Aravalli hills',
  },
  {
    id: 'city-lake-scooter',
    name: 'City & Lake Urban Scooter (Sample)',
    category: 'Scooters',
    pricePerDay: 600,
    specs: '2 Riders · Automatic',
    transmission: 'Automatic (Gearless)',
    capacity: '2 Riders',
    fuelNote: 'Petrol · Self-fuel policy',
    idealRoute: 'Nakki Lake, Dilwara Temples & local Abu Road errands',
    description:
      'Nimble gearless scooter tailored for effortless local mobility, narrow market streets, and relaxed lakeside sightseeing.',
    highlights: [
      'Lightweight automatic handling for stress-free hill town rides',
      'Under-seat storage for day packs and essentials',
      'Economical option for solo travelers and couples',
    ],
    imageUrl: '/src/assets/images/fleet_scooter_urban_1798702720698.jpg',
    imageAlt: 'Matte graphite urban automatic scooter parked along a stone lakeside promenade at twilight',
  },
];

export function buildWhatsAppInquiryUrl(params: {
  customerName: string;
  phone: string;
  category: string;
  vehicleName?: string;
  pickupLocation?: string;
  pickupDate: string;
  returnDate: string;
  notes?: string;
}): string {
  const message = formatWhatsAppInquiryMessage(params);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function formatWhatsAppInquiryMessage(params: {
  customerName: string;
  phone: string;
  category: string;
  vehicleName?: string;
  pickupLocation?: string;
  pickupDate: string;
  returnDate: string;
  notes?: string;
}): string {
  const lines = [
    'Hello Shiv Self Drive Rental Service,',
    `Name: ${params.customerName.trim()}`,
    `Phone: ${params.phone.trim()}`,
    `Category: ${params.category}`,
  ];
  if (params.vehicleName && params.vehicleName.trim()) {
    lines.push(`Preferred Vehicle: ${params.vehicleName.trim()}`);
  }
  if (params.pickupLocation && params.pickupLocation.trim()) {
    lines.push(`Pickup Point: ${params.pickupLocation.trim()}`);
  }
  lines.push(`Dates: ${params.pickupDate} to ${params.returnDate}`);
  if (params.notes && params.notes.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }
  lines.push('Please confirm availability.');
  return lines.join('\n');
}

export function calculateDaysInclusive(pickupDate: string, returnDate: string): number {
  if (!pickupDate || !returnDate) return 0;
  const start = new Date(`${pickupDate}T00:00:00`);
  const end = new Date(`${returnDate}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  if (Number.isNaN(diffMs) || diffMs < 0) return 0;
  return Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)) + 1);
}

export function formatCurrencyINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
