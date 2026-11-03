import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { CULINARY_RITUALS, HOW_TO_ENJOY } from '../../data/microgreens';
import BotanicalImage from './BotanicalImage';
import { Salad, Sandwich, Soup, GlassWater, CookingPot, Utensils } from 'lucide-react';

const PAIRING_ICONS: Record<string, ReactNode> = {
  salads: <Salad className="w-4 h-4 text-[#3d5a45]" />,
  sandwiches: <Sandwich className="w-4 h-4 text-[#3d5a45]" />,
  wraps: <Utensils className="w-4 h-4 text-[#3d5a45]" />,
  soups: <Soup className="w-4 h-4 text-[#3d5a45]" />,
  smoothies: <GlassWater className="w-4 h-4 text-[#3d5a45]" />,
  bowls: <CookingPot className="w-4 h-4 text-[#3d5a45]" />,
};

export default function RootsHowToSection() {
  return (
    <section id="how-to-enjoy" className="py-24 sm:py-32 px-6 sm:px-14 bg-white border-t border-[rgba(26,26,26,0.08)]">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
          <p className="font-geist-mono opacity-60 text-[#1a1a1a]">
            Culinary Integration · Daily Rituals
          </p>
          <h2 className="font-serif-cormorant font-light text-5xl sm:text-6xl text-[#1a1a1a] tracking-tight">
            How to Enjoy
          </h2>
          <p className="font-serif-cormorant italic text-xl text-[#3d5a45]">
            &ldquo;A little green. A lot of goodness.&rdquo;
          </p>
          <p className="text-sm font-light text-[#1a1a1a]/70 font-geist leading-relaxed max-w-md mx-auto">
            Zero chopping boards. Pinch a fresh handful straight from the craft punnet onto your daily meals for immediate cellular vitality.
          </p>
        </div>

        {/* Alternating Editorial Story Blocks */}
        <div className="space-y-16 mb-24">
          {CULINARY_RITUALS.map((ritual, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.div
                key={ritual.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center bg-[#f8f7f4] border border-[rgba(26,26,26,0.08)] p-8 sm:p-12 rounded-sm ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Photo Side */}
                <div className={`${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="overflow-hidden rounded-sm border border-[rgba(26,26,26,0.08)]">
                    <BotanicalImage
                      src={ritual.imageUrl}
                      alt={ritual.title}
                      aspectRatio="landscape"
                      varietyName={ritual.title}
                      className="w-full h-72 sm:h-80 object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>

                {/* Editorial Narrative Side */}
                <div className={`space-y-4 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-serif-cormorant text-3xl font-light text-[#3d5a45]">
                      {ritual.number}
                    </span>
                    <span className="font-geist-mono text-[#3d5a45] text-[10px] bg-[#3d5a45]/8 px-2.5 py-1 rounded">
                      {ritual.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif-cormorant text-3xl sm:text-4xl text-[#1a1a1a] leading-tight">
                    {ritual.title}
                  </h3>

                  <p className="text-sm text-[#1a1a1a]/70 font-geist font-light leading-relaxed">
                    {ritual.description}
                  </p>

                  <div className="border-l-2 border-[#3d5a45] pl-4 py-1 italic font-serif-cormorant text-sm text-[#3d5a45]">
                    &ldquo;{ritual.quote}&rdquo;
                  </div>

                  <div className="pt-2">
                    <p className="font-geist-mono opacity-50 text-[10px] mb-2">
                      RECOMMENDED VARIETIES:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {ritual.recommendedGreens.map((green, gIdx) => (
                        <span
                          key={gIdx}
                          className="font-geist text-xs text-[#1a1a1a] bg-white px-3 py-1 rounded-full border border-[rgba(26,26,26,0.1)]"
                        >
                          {green}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 6 Everyday Uses Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10 border-t border-[rgba(26,26,26,0.08)]">
          {HOW_TO_ENJOY.map(item => (
            <div
              key={item.id}
              className="bg-[#f8f7f4] border border-[rgba(26,26,26,0.08)] p-6 rounded-sm space-y-2 hover:border-[#1a1a1a] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white border border-[rgba(26,26,26,0.1)] flex items-center justify-center">
                  {PAIRING_ICONS[item.id] || <Utensils className="w-4 h-4 text-[#3d5a45]" />}
                </div>
                <div>
                  <h4 className="font-serif-cormorant text-xl text-[#1a1a1a]">
                    {item.title}
                  </h4>
                  <span className="font-geist-mono text-[9px] opacity-60 text-[#1a1a1a] block">
                    {item.subtitle}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#1a1a1a]/70 font-geist font-light leading-relaxed pt-1">
                {item.tip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
