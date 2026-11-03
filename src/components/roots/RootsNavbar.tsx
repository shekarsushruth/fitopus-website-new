import { ShoppingBag, ArrowLeft } from 'lucide-react';

interface RootsNavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onBackToFitopus: () => void;
}

export default function RootsNavbar({
  cartCount,
  onOpenCart,
  onBackToFitopus,
}: RootsNavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#f8f7f4]/95 backdrop-blur-md border-b border-[rgba(26,26,26,0.06)] transition-all">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-14 py-6 flex justify-between items-center">
        {/* Brand: Roots. in Cormorant Garamond */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="font-serif-cormorant text-3xl sm:text-4xl font-semibold tracking-tight text-[#1a1a1a] hover:opacity-85 transition-opacity select-none"
          >
            Roots.
          </a>
          <span className="hidden sm:inline-block font-geist-mono text-[#1a1a1a]/50 text-[10px] tracking-widest uppercase border-l border-[rgba(26,26,26,0.12)] pl-5">
            Bengaluru Hydroponics
          </span>
        </div>

        {/* Clean Nav Links */}
        <nav className="flex items-center gap-6 sm:gap-10">
          <a
            href="#harvest"
            className="hidden md:inline-block font-geist text-xs text-[#1a1a1a] border-b border-transparent hover:border-[#1a1a1a] transition-all tracking-wide"
          >
            Collection
          </a>
          <a
            href="#the-science"
            className="hidden md:inline-block font-geist text-xs text-[#1a1a1a] border-b border-transparent hover:border-[#1a1a1a] transition-all tracking-wide"
          >
            Why Microgreens
          </a>
          <a
            href="#how-to-enjoy"
            className="hidden md:inline-block font-geist text-xs text-[#1a1a1a] border-b border-transparent hover:border-[#1a1a1a] transition-all tracking-wide"
          >
            Rituals
          </a>

          {/* Switch to Fitopus Meals */}
          <button
            onClick={onBackToFitopus}
            className="hidden sm:inline-flex items-center gap-1.5 font-geist text-xs text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors"
            title="Switch to Fitopus Daily Meal Subscriptions"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Fitopus Meals
          </button>

          {/* Variation 3: .btn-round Order Fresh / Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="btn-round gap-2 py-2.5 px-6 text-xs"
            aria-label={`Open harvest cart with ${cartCount} items`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Order Fresh</span>
            {cartCount > 0 && (
              <span className="ml-1 inline-flex items-center justify-center bg-[#3d5a45] text-white text-[10px] font-mono px-2 py-0.5 rounded-full tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
