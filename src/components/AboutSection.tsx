import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/studioData';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Split Photography */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-sm gold-hairline bg-[#151515] lg:col-span-5"
          >
            {!imgError ? (
              <img
                src="/src/assets/images/about_studio_suv_1797097657259.jpg"
                alt="Freshly detailed black luxury 4x4 SUV parked under warm golden studio lighting"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full min-h-[340px] w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-[#151515] p-8 text-center">
                <ShieldCheck className="h-10 w-10 text-[#D6A928]" />
                <p className="mt-3 font-display text-2xl font-bold text-white">
                  {BRAND.name}
                </p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3">
              <img
                src={BRAND.logoPath}
                alt="LEVELUP CAR WASH emblem"
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-[#D6A928]/60"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-wide text-white">
                  {BRAND.name}
                </p>
                <p className="text-xs tracking-wider text-[#D6A928]">
                  Fatehgarh Churian · Punjab
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Story */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-sm gold-hairline bg-[#151515] p-7 sm:p-10 lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A928]">
                ABOUT US
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
                MORE THAN JUST A CAR WASH.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#E5E5E5] sm:text-lg">
                At LEVELUP CAR WASH, we believe every vehicle deserves premium care. We focus on quality cleaning, professional steam washing and detailing using branded products to deliver a cleaner, shinier finish.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-wide text-white">
                    Branded Product Discipline
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">
                    Every bottle in our studio is chosen for clear-coat safety, rich gloss, and gentle cabin conditioning—never harsh local chemicals.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-wide text-white">
                    Built for Real Roads
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C8C8C8]">
                    From rural dust and monsoon splashes to highway bugs, we restore SUVs, sedans, and family cars to a crisp showroom presence.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D6A928]">
                {BRAND.tagline}
              </p>
              <a
                href="#booking"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#D6A928] px-6 py-3 text-xs font-bold tracking-widest text-[#050505] transition-colors hover:bg-[#E8C14D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>BOOK YOUR SESSION</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
