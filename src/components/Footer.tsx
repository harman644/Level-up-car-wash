import { Instagram, MapPin } from 'lucide-react';
import { BRAND, SERVICES } from '../data/studioData';

export default function Footer() {
  return (
    <footer className="border-t border-[#D6A928]/25 bg-[#050505] pt-16 pb-10 text-sm text-[#C8C8C8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928] rounded"
            >
              <img
                src={BRAND.logoPath}
                alt="LEVELUP CAR WASH official logo"
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-full object-cover ring-1 ring-[#D6A928]/55"
              />
              <div>
                <span className="block font-display text-xl font-bold tracking-wide text-white">
                  LEVELUP <span className="text-[#D6A928]">CAR WASH</span>
                </span>
                <span className="block text-xs tracking-[0.18em] text-[#D6A928]">
                  {BRAND.tagline}
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-sm leading-relaxed text-[#C8C8C8]">
              Premium Car Wash, Professional Steam Cleaning, and Car Detailing in Fatehgarh Churian using 100% branded automotive care products.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold tracking-wider text-white">
              NAVIGATION
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href="#services" className="transition-colors hover:text-[#D6A928]">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#D6A928]">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#D6A928]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#location" className="transition-colors hover:text-[#D6A928]">
                  Location
                </a>
              </li>
              <li>
                <a href="#booking" className="transition-colors hover:text-[#D6A928]">
                  Book Your Wash
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold tracking-wider text-white">
              OUR SERVICES
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#D6A928]"
                  >
                    {service.number}. {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Instagram */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold tracking-wider text-white">
              VISIT &amp; FOLLOW
            </h3>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A928]"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">
                  Balbawa Road, Near Hebron World School, Fatehgarh Churian, Punjab, India.
                </p>
              </div>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-[#D6A928]/40 px-4 py-2 text-xs font-semibold tracking-wider text-white transition-colors hover:border-[#D6A928] hover:text-[#D6A928]"
              >
                <Instagram className="h-4 w-4 text-[#D6A928]" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} LEVELUP CAR WASH · Fatehgarh Churian, Punjab
          </p>
          <p className="font-semibold tracking-[0.2em] text-[#D6A928]">
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
