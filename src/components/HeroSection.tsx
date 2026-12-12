import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, CalendarCheck, Sparkles } from 'lucide-react';
import { BRAND } from '../data/studioData';

export default function HeroSection() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-[#050505]"
    >
      {/* Background photograph with measured contrast scrim */}
      <div className="absolute inset-0 z-0">
        {!heroImgError ? (
          <motion.img
            initial={{ scale: 1.04, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            src="/src/assets/images/hero_black_suv_wash_1797097655667.jpg"
            alt="Freshly washed black luxury SUV with water droplets under metallic gold detailing lights"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#151515] via-[#050505] to-[#1A1406]" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/72 to-[#050505]/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/45 to-transparent"
        />
      </div>

      {/* Subtle gold architectural ambient edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#D6A928]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          {/* Official brand emblem lockup */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-4 sm:mb-8"
          >
            <div className="relative shrink-0 rounded-full p-0.5 ring-1 ring-[#D6A928]/60 gold-glow-subtle">
              <img
                src={BRAND.logoPath}
                alt="LEVELUP CAR WASH official crest"
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20"
              />
            </div>
            <div className="text-xs sm:text-sm tracking-wide text-[#C8C8C8]">
              <p className="font-semibold text-white">LEVELUP CAR WASH</p>
              <p className="mt-0.5 text-[#C8C8C8]">
                Fatehgarh Churian, Punjab <span aria-hidden="true">·</span> Balbawa Road
              </p>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]"
          >
            TAKE YOUR CAR TO THE{' '}
            <span className="italic text-[#D6A928]">NEXT LEVEL.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-lg font-semibold tracking-wide text-[#E5E5E5] sm:text-xl"
          >
            Premium Car Wash. Professional Steam Cleaning. Exceptional Detailing.
          </motion.p>

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 max-w-2xl text-base leading-relaxed text-[#C8C8C8] sm:text-lg"
          >
            Give your vehicle the care it deserves with premium products and professional attention to every detail.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#booking"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-[#D6A928] px-7 py-3.5 text-sm font-bold tracking-widest text-[#050505] transition-all duration-200 hover:bg-[#E8C14D] gold-glow-subtle whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>BOOK YOUR WASH</span>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-[#D6A928]/60 bg-[#050505]/65 px-7 py-3.5 text-sm font-semibold tracking-widest text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#D6A928] hover:bg-[#151515] hover:text-[#D6A928] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A928]"
            >
              <span>EXPLORE SERVICES</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Brand tagline strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/12 pt-5 text-xs tracking-[0.2em] text-[#C8C8C8] sm:mt-12"
          >
            <span className="inline-flex items-center gap-2 font-semibold text-[#D6A928]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {BRAND.tagline}
            </span>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              |
            </span>
            <span>Branded Automotive Products Only</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
