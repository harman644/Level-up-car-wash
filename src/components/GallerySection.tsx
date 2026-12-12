import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BRAND,
  GALLERY_ENTRIES,
  type GalleryPhotoItem,
} from '../data/studioData';

type GalleryFilter = 'all' | 'suvs' | 'wash' | 'detailing';

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'suvs', label: 'SUVs & Fleet' },
  { id: 'wash', label: 'Foam & Steam' },
  { id: 'detailing', label: 'Detailing & Results' },
];

export default function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleEntries = useMemo(() => {
    if (filter === 'all') return GALLERY_ENTRIES;
    return GALLERY_ENTRIES.filter((entry) => entry.category === filter);
  }, [filter]);

  const photoItems = useMemo(
    () =>
      visibleEntries.filter(
        (entry): entry is GalleryPhotoItem => entry.kind === 'photo'
      ),
    [visibleEntries]
  );

  const activeIndex = useMemo(
    () => photoItems.findIndex((item) => item.id === lightboxId),
    [photoItems, lightboxId]
  );
  const activePhoto = activeIndex >= 0 ? photoItems[activeIndex] : null;

  const goNext = useCallback(() => {
    if (photoItems.length === 0) return;
    setLightboxId(
      photoItems[(activeIndex + 1) % photoItems.length].id
    );
  }, [photoItems, activeIndex]);

  const goPrev = useCallback(() => {
    if (photoItems.length === 0) return;
    setLightboxId(
      photoItems[(activeIndex - 1 + photoItems.length) % photoItems.length].id
    );
  }, [photoItems, activeIndex]);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxId(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto, goNext, goPrev]);

  return (
    <section
      id="gallery"
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filters */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A928]">
              OUR WORK — STUDIO GALLERY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              Crafted Finishes Across Every Vehicle Class
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C8C8C8]">
              Studio visuals illustrating our foam wash, steam cleaning, detailing, and before-and-after finish standards. For real daily deliveries in Fatehgarh Churian, view{' '}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D6A928] underline underline-offset-4 hover:text-[#E8C14D]"
              >
                {BRAND.instagramHandle}
              </a>
              .
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter studio showcase"
            className="flex flex-wrap gap-1.5 rounded-sm border border-white/10 bg-[#151515] p-1"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-10 rounded-sm px-3.5 py-2 text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928] ${
                    active
                      ? 'bg-[#D6A928] text-[#050505]'
                      : 'text-[#C8C8C8] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry-style grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[250px]">
          {visibleEntries.map((entry, idx) => {
            if (entry.kind === 'showcase') {
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className={`flex flex-col justify-between rounded-sm gold-hairline bg-[#151515] p-6 ${
                    filter === 'all' ? entry.spanClass : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#D6A928]">
                      {entry.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">
                      {entry.description}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-[#E5E5E5]">
                    {entry.items.map((line) => (
                      <li key={line} className="flex items-center gap-2">
                        <span className="h-1 w-1 shrink-0 bg-[#D6A928]" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            }

            const isBroken = Boolean(brokenImages[entry.id]);

            return (
              <motion.button
                key={entry.id}
                type="button"
                onClick={() => setLightboxId(entry.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                aria-label={`View full screen: ${entry.title}`}
                className={`group relative overflow-hidden rounded-sm gold-hairline bg-[#151515] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928] ${
                  filter === 'all' ? entry.spanClass : 'aspect-[4/3]'
                }`}
              >
                {!isBroken ? (
                  <img
                    src={entry.image}
                    alt={entry.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [entry.id]: true }))
                    }
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                      filter === 'all' ? entry.aspectClass : 'h-full w-full'
                    }`}
                  />
                ) : (
                  <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-[#151515] p-6 text-center">
                    <ShieldCheck className="h-8 w-8 text-[#D6A928]" />
                    <span className="mt-2 font-display text-lg font-bold text-white">
                      {entry.title}
                    </span>
                  </div>
                )}

                {/* Contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/95"
                />

                {/* Expand icon affordance */}
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 bg-black/55 text-white opacity-90 backdrop-blur-sm transition-colors duration-200 group-hover:border-[#D6A928] group-hover:text-[#D6A928]">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold tracking-wider text-[#D6A928]">
                    {entry.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-wide text-white">
                    {entry.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#C8C8C8] sm:text-sm">
                    {entry.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Direct link to real vehicle updates */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#C8C8C8] sm:text-sm">
            Want to see fresh customer cars rolling out of our Fatehgarh Churian bay?
          </p>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-bold tracking-widest text-[#D6A928] transition-colors hover:text-[#E8C14D] whitespace-nowrap shrink-0"
          >
            <span>VIEW REAL REELS ON {BRAND.instagramHandle.toUpperCase()}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Full-Screen Image Viewer Lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#D6A928]">
                  {activePhoto.categoryLabel} · {activeIndex + 1} / {photoItems.length}
                </p>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close full-screen viewer"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-[#151515] text-white transition-colors hover:border-[#D6A928] hover:text-[#D6A928] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-sm gold-hairline bg-[#0D0D0D]">
              <img
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full object-contain"
              />

              {photoItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/20 bg-black/75 text-white transition-colors hover:border-[#D6A928] hover:text-[#D6A928] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/20 bg-black/75 text-white transition-colors hover:border-[#D6A928] hover:text-[#D6A928] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 text-xs text-[#C8C8C8] sm:flex-row sm:items-center sm:text-sm">
              <p>{activePhoto.subtitle}</p>
              <p className="text-xs text-white/60">{activePhoto.disclosure}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
