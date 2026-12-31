import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FleetSection } from './components/FleetSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileDrawer } from './components/MobileDrawer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { RentalGuideSection } from './components/RentalGuideSection';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import {
  FLEET_VEHICLES,
  type FilterCategory,
  type Vehicle,
  type VehicleCategory,
} from './data/fleet';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedBookingCategory, setSelectedBookingCategory] =
    useState<VehicleCategory>('Self Drive Cars');
  const [selectedVehicleName, setSelectedVehicleName] = useState('');
  const [inspectedVehicle, setInspectedVehicle] = useState<Vehicle | null>(null);

  const handleSelectVehicleForInquiry = (vehicle: Vehicle) => {
    setSelectedBookingCategory(vehicle.category);
    setSelectedVehicleName(vehicle.name);
    const bookingElement = document.getElementById('booking');
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-pearl-white flex flex-col">
      <Header onOpenMenu={() => setDrawerOpen(true)} />

      <main className="flex-1">
        <HeroSection />

        <FleetSection
          vehicles={FLEET_VEHICLES}
          activeCategory={activeFilter}
          onCategoryChange={setActiveFilter}
          onSelectVehicleForInquiry={handleSelectVehicleForInquiry}
          onInspectVehicle={setInspectedVehicle}
        />

        <RentalGuideSection />

        <BookingSection
          selectedCategory={selectedBookingCategory}
          onCategoryChange={setSelectedBookingCategory}
          selectedVehicleName={selectedVehicleName}
          onClearVehicle={() => setSelectedVehicleName('')}
        />
      </main>

      <Footer />

      <MobileStickyBar />

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <VehicleDetailModal
        vehicle={inspectedVehicle}
        onClose={() => setInspectedVehicle(null)}
        onSelectForInquiry={handleSelectVehicleForInquiry}
      />
    </div>
  );
}
