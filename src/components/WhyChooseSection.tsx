import { motion } from 'motion/react';
import { Award, CheckCircle2, Droplets, Eye } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/studioData';

const ICONS = [Award, CheckCircle2, Eye, Droplets];

export default function WhyChooseSection() {
  return (
    <section
      id="why-levelup"
      className="relative border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A928]">
              WHY CHOOSE LEVELUP?
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              Built Around Branded Chemistry &amp; Studio Precision
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#C8C8C8] sm:text-base">
            All products used across our wash, steam, and detailing bays are genuine branded formulations chosen to preserve your vehicle’s finish.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-sm gold-hairline bg-[#151515] p-6 transition-colors duration-200 hover:border-[#D6A928]/65"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-display text-2xl font-bold tabular-nums text-[#D6A928]">
                      {item.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#D6A928]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8C8C8]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-white/10 text-xs font-semibold tracking-wider text-[#D6A928]">
                  {item.emphasis}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
