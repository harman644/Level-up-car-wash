import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, ShieldCheck, X } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export default function ServicesSection({
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeService) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeService]);

  const handleBookFromModal = (service: ServiceItem) => {
    setActiveService(null);
    onSelectServiceForBooking(service.shortTitle);
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A928]">
              OUR SERVICES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              Three Disciplines of Modern Vehicle Care
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#C8C8C8] sm:text-base">
            Every bay session is performed with genuine, branded automotive care formulations for safe, glossy, long-lasting results.
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const isBroken = Boolean(brokenImages[service.id]);
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-sm gold-hairline bg-[#151515] transition-colors duration-200 hover:border-[#D6A928]/60"
              >
                {/* 4:3 visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D]">
                  {!isBroken ? (
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1B1B1B] to-[#0B0B0B] p-6 text-center">
                      <ShieldCheck className="h-10 w-10 text-[#D6A928]" />
                      <span className="mt-3 font-display text-xl font-bold text-white">
                        {service.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-black/25"
                  />
                  <span className="absolute left-5 top-4 font-display text-3xl font-bold tabular-nums text-[#D6A928] drop-shadow">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#C8C8C8]">
                      {service.focusLabel}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                      SERVICE {service.number} — {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#C8C8C8] sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#D6A928] px-5 py-2.5 text-xs font-bold tracking-widest text-[#050505] transition-colors duration-200 hover:bg-[#E8C14D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>EXPLORE MORE</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveService(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm gold-hairline bg-[#151515] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-[#C8C8C8] transition-colors hover:border-[#D6A928] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-semibold tracking-[0.2em] text-[#D6A928]">
              SERVICE {activeService.number} · {activeService.focusLabel}
            </p>
            <h3
              id="service-modal-title"
              className="mt-2 pr-10 font-display text-3xl font-bold tracking-wide text-white"
            >
              {activeService.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#C8C8C8] sm:text-base">
              {activeService.description}
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-white">
                WHAT THIS SESSION FOCUSES ON
              </p>
              <ul className="space-y-2.5">
                {activeService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#E5E5E5]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A928]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-sm border border-[#D6A928]/25 bg-[#0D0D0D] p-4">
              <p className="text-xs font-semibold tracking-wider text-[#D6A928]">
                BRANDED PRODUCT STANDARD
              </p>
              <p className="mt-1 text-sm text-[#C8C8C8]">
                {activeService.brandedNote}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => handleBookFromModal(activeService)}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-[#D6A928] px-6 py-3 text-xs font-bold tracking-widest text-[#050505] transition-colors hover:bg-[#E8C14D] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>REQUEST THIS SERVICE</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/15 px-6 py-3 text-xs font-semibold tracking-widest text-[#C8C8C8] transition-colors hover:border-white/40 hover:text-white whitespace-nowrap"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
