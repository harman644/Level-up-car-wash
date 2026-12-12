import { useState } from 'react';
import { ExternalLink, Instagram, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/studioData';

const INSTAGRAM_PREVIEW_TILES = [
  {
    id: 'ig-1',
    image: '/src/assets/images/hero_black_suv_wash_1797097655667.jpg',
    alt: 'Mirror-black SUV water-beading showcase',
    caption: 'Hydrophobic Gloss Check',
  },
  {
    id: 'ig-2',
    image: '/src/assets/images/service_premium_wash_1797097655862.jpg',
    alt: 'Snow foam wash bay preview',
    caption: 'Snow Foam Pre-Wash',
  },
  {
    id: 'ig-3',
    image: '/src/assets/images/service_steam_wash_1797097657606.jpg',
    alt: 'High-pressure steam cleaning preview',
    caption: 'Cabin Steam Refresh',
  },
  {
    id: 'ig-4',
    image: '/src/assets/images/gallery_before_after_1797097659897.jpg',
    alt: 'Before and after paint clarity preview',
    caption: 'Before & After Clarity',
  },
];

export default function InstagramSection() {
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  return (
    <section
      id="instagram"
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A928]">
              INSTAGRAM COMMUNITY
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              FOLLOW THE LEVEL UP EXPERIENCE
            </h2>
            <p className="mt-2 text-sm text-[#C8C8C8] sm:text-base">
              Daily wash bay reels, freshly detailed customer SUVs, and studio updates at{' '}
              <span className="font-semibold text-white">
                {BRAND.instagramHandle}
              </span>
              .
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-[#D6A928] px-6 py-3.5 text-xs font-bold tracking-widest text-[#050505] transition-colors hover:bg-[#E8C14D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>FOLLOW {BRAND.instagramHandle.toUpperCase()}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {INSTAGRAM_PREVIEW_TILES.map((tile) => (
            <a
              key={tile.id}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm gold-hairline bg-[#151515] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
            >
              {!broken[tile.id] ? (
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBroken((prev) => ({ ...prev, [tile.id]: true }))
                  }
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#151515]">
                  <ShieldCheck className="h-8 w-8 text-[#D6A928]" />
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                <span className="truncate text-xs font-semibold tracking-wide text-white sm:text-sm">
                  {tile.caption}
                </span>
                <Instagram
                  className="h-4 w-4 shrink-0 text-[#D6A928]"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
