import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { BRAND } from '../data/studioData';

export default function LocationSection() {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim();
  const encodedQuery = encodeURIComponent(BRAND.fullAddressQuery);

  // Official Google Maps Embed API v1/place URL when API key is configured,
  // with clean Google Maps query embed fallback when API key is not yet enabled.
  const mapEmbedUrl = mapsApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        mapsApiKey
      )}&q=${encodedQuery}&solution_id=gmp_mcp_codeassist_v1_aistudio`
    : `https://maps.google.com/maps?q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
  const openMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  return (
    <section
      id="location"
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Address & Studio Directions Panel */}
          <div className="flex flex-col justify-between rounded-sm gold-hairline bg-[#151515] p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A928]">
                STUDIO LOCATION
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
                VISIT LEVELUP CAR WASH
              </h2>

              <div className="mt-7 flex items-start gap-4 border-t border-white/10 pt-7">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#D6A928]/40 bg-[#0A0A0A] text-[#D6A928]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <address className="not-italic text-base leading-relaxed text-[#E5E5E5] sm:text-lg">
                  {BRAND.addressLines.map((line, i) => (
                    <span
                      key={line}
                      className={`block ${
                        i === 0 ? 'font-display text-2xl font-bold tracking-wide text-white' : ''
                      }`}
                    >
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="mt-6 rounded-sm border border-white/10 bg-[#0D0D0D] p-4 text-sm text-[#C8C8C8]">
                <p className="font-semibold text-white">Easy Landmark Access</p>
                <p className="mt-1 leading-relaxed">
                  Conveniently situated on Balbawa Road near Hebron World School in Fatehgarh Churian—ready for quick washes, steam sanitizing, and full detailing sessions.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-[#D6A928] px-6 py-3.5 text-xs font-bold tracking-widest text-[#050505] transition-colors hover:bg-[#E8C14D] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>GET DIRECTIONS</span>
              </a>

              <a
                href={openMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-[#D6A928]/50 px-5 py-3.5 text-xs font-semibold tracking-widest text-white transition-colors hover:border-[#D6A928] hover:text-[#D6A928] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
              >
                <span>GOOGLE MAPS</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="relative overflow-hidden rounded-sm gold-hairline bg-[#151515] lg:col-span-7">
            <iframe
              title="LEVELUP CAR WASH — Balbawa Road, Near Hebron World School, Fatehgarh Churian"
              src={mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-[360px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
