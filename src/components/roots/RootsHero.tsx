import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppOrderUrl } from '../../data/microgreens';

interface RootsHeroProps {
  onExploreHarvest: () => void;
}

export default function RootsHero({ onExploreHarvest }: RootsHeroProps) {
  const directInquiryUrl = buildWhatsAppOrderUrl([]);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Hero microgreens photography on warm natural background
  const heroImageUrl =
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1400&auto=format&fit=crop&q=85';

  return (
    <section className="relative overflow-hidden bg-[#faf8f5] text-[#1a1a1a] border-b border-[rgba(26,26,26,0.06)]">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20">
        {/* Grid with items-stretch ensuring exact vertical alignment on PC / desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Exact Editorial Typography & Flush Alignment */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between text-left"
          >
            <div className="pt-1">
              {/* Small Monospace Lab Header */}
              <p className="font-geist-mono text-[10px] text-[#3d5a45] uppercase tracking-[0.25em] mb-4">
                HYDROPONIC APOTHECARY · BENGALURU
              </p>

              {/* Monumental All-Caps Serif Headline */}
              <h1 className="font-serif-cormorant font-normal text-4xl sm:text-5xl lg:text-[3.9rem] xl:text-[4.5rem] text-[#1a1a1a] leading-[0.98] tracking-[-0.02em] uppercase select-none">
                LIVING GREENS <br />
                INSPIRED BY <br />
                NATURE, <br />
                HARVESTED FOR <br />
                YOU.
              </h1>

              {/* Exact 3 Clean Stacked Statements from Reference */}
              <div className="space-y-1.5 font-geist text-sm sm:text-base text-[#1a1a1a]/75 font-light mt-6 sm:mt-8 mb-8 sm:mb-10">
                <p>Living enzymes intact.</p>
                <p>Up to 40× concentrated phytonutrients.</p>
                <p>Harvested day-of-delivery in Bengaluru.</p>
              </div>

              {/* Action Buttons: Minimalist Rectangular Border Button */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  onClick={onExploreHarvest}
                  className="group border border-[#1a1a1a] bg-transparent hover:bg-[#1a1a1a] hover:text-[#faf8f5] text-[#1a1a1a] px-7 py-3.5 font-geist text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-3"
                >
                  <span>DISCOVER THE COLLECTION</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </button>

                <a
                  href={directInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[rgba(26,26,26,0.18)] hover:border-[#3d5a45] bg-transparent hover:bg-[#3d5a45] hover:text-[#faf8f5] text-[#1a1a1a]/80 px-5 py-3.5 font-geist text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-2"
                  title={`Chat with master grower on ${WHATSAPP_DISPLAY}`}
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] group-hover:text-white transition-colors" />
                  <span>ORDER VIA WHATSAPP</span>
                </a>
              </div>
            </div>

            {/* Origin Micro-Stamp at bottom (flush with right image footer) */}
            <div className="mt-8 pt-5 border-t border-[rgba(26,26,26,0.08)] flex items-center justify-between font-geist-mono text-[10px] text-[#1a1a1a]/50">
              <div className="flex items-center gap-4">
                <span>ZERO SYNTHETIC SPRAYS</span>
                <span>·</span>
                <span>RECYCLABLE PUNNETS</span>
              </div>
              <span>FSSAI LICENSED</span>
            </div>
          </motion.div>

          {/* Right Column: Exact Equal-Height Flush Photo Container on PC View */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="relative w-full flex-1 min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] rounded-[4px] overflow-hidden bg-[#eee9df] border border-[rgba(26,26,26,0.08)] shadow-md group">
              {/* Full Bleed Image Filling the Entire Right Box */}
              <img
                src={heroImageUrl}
                alt="Living Hydroponic Microgreens Fresh Harvest"
                onLoad={() => setImageLoaded(true)}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${
                  imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-102'
                } group-hover:scale-[1.02]`}
              />

              {/* Soft Warm Sunlit Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/30 via-transparent to-transparent pointer-events-none" />

              {/* Floating Apothecary Label Badge (Tribute to Velora Reference Bottle Label) */}
              <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 bg-white/95 backdrop-blur-md border border-[#1a1a1a]/15 p-5 sm:p-6 max-w-[210px] sm:max-w-[230px] text-center shadow-xl">
                <div className="font-geist-mono text-[9px] text-[#3d5a45] uppercase tracking-widest mb-1.5 font-semibold">
                  LIVING SPECIMEN 01
                </div>
                <div className="font-serif-cormorant text-2xl sm:text-3xl font-light text-[#1a1a1a] leading-none mb-1">
                  ROOTS
                </div>
                <div className="font-geist text-[11px] text-[#1a1a1a]/70 uppercase tracking-widest font-light mb-2.5">
                  RADIANCE HARVEST
                </div>
                <div className="w-8 h-px bg-[#1a1a1a]/20 mx-auto mb-2" />
                <div className="font-geist-mono text-[9px] text-[#1a1a1a]/60">
                  30 g · ZERO RESIDUE
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
