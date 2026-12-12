import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseSection from './components/WhyChooseSection';
import GallerySection from './components/GallerySection';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import BookingSection from './components/BookingSection';
import InstagramSection from './components/InstagramSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState('Premium Car Wash');

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectServiceForBooking={setSelectedService} />
        <WhyChooseSection />
        <GallerySection />
        <AboutSection />
        <LocationSection />
        <BookingSection preselectedService={selectedService} />
        <InstagramSection />
      </main>
      <Footer />
    </div>
  );
}
