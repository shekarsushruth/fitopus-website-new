import { motion } from 'motion/react';
import { BOTANICAL_PYRAMID } from '../../data/microgreens';
import BotanicalImage from './BotanicalImage';

export default function RootsWhySection() {
  return (
    <section id="the-science" className="py-24 sm:py-32 px-6 sm:px-14 bg-[#f8f7f4] border-t border-[rgba(26,26,26,0.08)]">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="font-geist-mono opacity-60 text-[#1a1a1a]">
            Nutritional Benefits · Fresh Living Greens
          </p>
          <h2 className="font-serif-cormorant font-light text-5xl sm:text-6xl text-[#1a1a1a] tracking-tight">
            Why Microgreens?
          </h2>
          <p className="text-sm sm:text-base font-light text-[#1a1a1a]/75 font-geist max-w-lg mx-auto leading-relaxed pt-2">
            Harvested in their first 7 to 14 days when nutrients are at their peak. Enjoy up to 40× more vitamins, living digestive enzymes, and intense fresh crunch.
          </p>
        </div>

        {/* 3 Vertical Botanical Panels */}
        <div className="grid md:grid-cols-3 gap-8">
          {BOTANICAL_PYRAMID.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white border border-[rgba(26,26,26,0.12)] p-7 rounded-sm flex flex-col justify-between hover:border-[#1a1a1a] transition-all duration-300 group shadow-xs"
            >
              <div>
                {/* Portrait Photo with Refined Border */}
                <div className="overflow-hidden rounded-sm mb-6 border border-[rgba(26,26,26,0.08)]">
                  <BotanicalImage
                    src={pillar.imageUrl}
                    alt={pillar.title}
                    aspectRatio="portrait"
                    varietyName={pillar.title}
                    className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Column Number & Category */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-serif-cormorant text-3xl font-light text-[#3d5a45]">
                    {pillar.number}
                  </span>
                  <span className="font-geist-mono text-[#3d5a45] text-[10px] font-semibold bg-[#3d5a45]/8 px-2 py-0.5 rounded">
                    {pillar.category}
                  </span>
                </div>

                <h3 className="font-serif-cormorant text-2xl sm:text-3xl text-[#1a1a1a] mb-1">
                  {pillar.title}
                </h3>

                <p className="font-geist font-semibold text-xs text-[#3d5a45] mb-3">
                  {pillar.metric}
                </p>

                <p className="text-xs sm:text-sm text-[#1a1a1a]/70 font-geist leading-relaxed mb-6 font-light">
                  {pillar.description}
                </p>
              </div>

              {/* Botanical Profile Underline Strip */}
              <div className="pt-4 border-t border-[rgba(26,26,26,0.08)] space-y-2">
                <p className="font-geist-mono opacity-50 text-[10px]">
                  PROFILE ATTRIBUTES:
                </p>
                <div className="space-y-1.5 font-geist text-xs text-[#1a1a1a]">
                  {pillar.notes.map((note, nIdx) => (
                    <div
                      key={nIdx}
                      className="flex items-center justify-between border-b border-[rgba(26,26,26,0.06)] pb-1"
                    >
                      <span className="font-light">{note}</span>
                      <span className="font-geist-mono text-[9px] text-[#3d5a45]">Live</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
