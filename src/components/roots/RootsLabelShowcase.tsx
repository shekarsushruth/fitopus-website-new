import { motion } from 'motion/react';
import { QrCode, ShieldCheck } from 'lucide-react';

export default function RootsLabelShowcase() {
  return (
    <section id="packaging" className="py-20 sm:py-28 bg-[#f8f7f4]">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-14">
        {/* Exact Variation 3 .lab-label Card with 4 Corner Marks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-[#1a1a1a] p-10 sm:p-16 md:p-20 relative shadow-sm"
        >
          {/* 4 Corner Marks in Geist Mono */}
          <div className="absolute top-5 left-5 font-geist-mono text-[10px] text-[#1a1a1a]/60">
            METRIC_01
          </div>
          <div className="absolute top-5 right-5 font-geist-mono text-[10px] text-[#1a1a1a]/60">
            LOT_2026_BLR
          </div>
          <div className="absolute bottom-5 left-5 font-geist-mono text-[10px] text-[#1a1a1a]/60">
            ROOTS_LAB
          </div>
          <div className="absolute bottom-5 right-5 font-geist-mono text-[10px] text-[#1a1a1a]/60">
            30G_FRESH
          </div>

          <div className="text-center max-w-4xl mx-auto">
            <p className="font-geist-mono text-[#3d5a45] uppercase tracking-widest text-[10px] mb-2">
              APOTHECARY SPECIFICATION
            </p>
            <h2 className="font-serif-cormorant text-4xl sm:text-5xl text-[#1a1a1a] mb-6">
              Botanical Profile
            </h2>
            <p className="font-geist text-xs sm:text-sm text-[#1a1a1a]/70 max-w-lg mx-auto leading-relaxed mb-12">
              Every Roots by Fitopus harvest box is compounded under strict sterile hydroponic protocols in Bengaluru.
            </p>

            {/* 4-Column Feature Grid from Variation 3 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 pt-4 border-t border-[rgba(26,26,26,0.08)]">
              <div className="text-center">
                <p className="font-geist-mono opacity-60 text-[#1a1a1a] mb-2">Nutrition</p>
                <p className="font-serif-cormorant text-2xl sm:text-3xl text-[#1a1a1a]">40× Concentration</p>
                <p className="text-[11px] text-[#1a1a1a]/60 font-geist mt-1">vs mature vegetables</p>
              </div>

              <div className="text-center">
                <p className="font-geist-mono opacity-60 text-[#1a1a1a] mb-2">Cultivation</p>
                <p className="font-serif-cormorant text-2xl sm:text-3xl text-[#1a1a1a]">Zero Synthetic</p>
                <p className="text-[11px] text-[#1a1a1a]/60 font-geist mt-1">Pesticide & chemical free</p>
              </div>

              <div className="text-center">
                <p className="font-geist-mono opacity-60 text-[#1a1a1a] mb-2">Timeline</p>
                <p className="font-serif-cormorant text-2xl sm:text-3xl text-[#1a1a1a]">Day-of Harvest</p>
                <p className="text-[11px] text-[#1a1a1a]/60 font-geist mt-1">Under 24h to door</p>
              </div>

              <div className="text-center">
                <p className="font-geist-mono opacity-60 text-[#1a1a1a] mb-2">Environment</p>
                <p className="font-serif-cormorant text-2xl sm:text-3xl text-[#1a1a1a]">Sterile Hydro</p>
                <p className="text-[11px] text-[#1a1a1a]/60 font-geist mt-1">Filtered RO water & coir</p>
              </div>
            </div>

            {/* Sub-label Details */}
            <div className="mt-12 pt-8 border-t border-[rgba(26,26,26,0.08)] flex flex-wrap items-center justify-between gap-4 text-xs font-geist text-[#1a1a1a]/70">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3d5a45]" />
                <span>Keep refrigerated at 2°C – 8°C · Consume within 7 days</span>
              </div>
              <div className="flex items-center gap-4 font-geist-mono text-[10px]">
                <span>FSSAI LIC. 21223180000000</span>
                <span>·</span>
                <span>BENGALURU, KA</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
