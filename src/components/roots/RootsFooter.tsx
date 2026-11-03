import { ArrowLeft } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppOrderUrl } from '../../data/microgreens';

interface RootsFooterProps {
  onBackToFitopus: () => void;
}

export default function RootsFooter({ onBackToFitopus }: RootsFooterProps) {
  const whatsappUrl = buildWhatsAppOrderUrl([]);

  return (
    <footer className="pt-24 sm:pt-32 pb-14 bg-[#3d5a45] text-white">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-14">
        {/* Variation 3 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 sm:gap-16">
          {/* Col 1 & 2: Brand & Mission */}
          <div className="md:col-span-2">
            <h2 className="font-serif-cormorant text-4xl sm:text-5xl font-light">
              Roots.
            </h2>
            <p className="mt-5 opacity-80 font-light font-geist text-sm sm:text-base leading-relaxed max-w-md">
              Elevating daily nutrition through vertical hydroponics. Harvested at the cotyledon stage for maximum vitality. Cultivated locally in Bengaluru.
            </p>
            <button
              onClick={onBackToFitopus}
              className="mt-6 inline-flex items-center gap-2 text-xs font-geist text-white/90 hover:text-white border-b border-white/40 hover:border-white pb-0.5 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Switch to Fitopus Meal Subscriptions</span>
            </button>
          </div>

          {/* Col 3: Orders */}
          <div>
            <p className="font-geist-mono text-white mb-5 uppercase tracking-widest text-[10px]">
              Orders
            </p>
            <p className="text-sm font-geist mb-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline transition-all"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
            <p className="text-sm font-geist">
              <a href="mailto:hello@fitopus.co" className="hover:underline transition-all">
                hello@fitopus.co
              </a>
            </p>
            <p className="text-xs font-geist text-white/70 mt-3">
              Mon–Sat, 7:00 AM – 7:00 PM IST
            </p>
          </div>

          {/* Col 4: Ecosystem & Social */}
          <div>
            <p className="font-geist-mono text-white mb-5 uppercase tracking-widest text-[10px]">
              Ecosystem
            </p>
            <p className="text-sm font-geist mb-2 text-white/90">
              @fitopus.co
            </p>
            <p className="text-sm font-geist mb-2 text-white/90">
              @fitogreens
            </p>
            <p className="text-xs font-geist text-white/70 mt-3">
              Bengaluru, Karnataka
            </p>
          </div>
        </div>

        {/* Divider & Copyright from Variation 3 */}
        <div className="h-[1px] bg-white/20 my-14" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-geist-mono opacity-60 text-white text-[11px]">
            © 2026 Roots by Fitopus · FSSAI Licensed
          </p>
          <p className="font-geist-mono opacity-50 text-white text-[10px]">
            ZERO CHEMICAL SPRAYS · STERILE HYDROPONICS
          </p>
        </div>
      </div>
    </footer>
  );
}
