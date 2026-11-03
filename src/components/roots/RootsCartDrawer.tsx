import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { RootsCartItem } from '../../types';
import { buildWhatsAppOrderUrl, WHATSAPP_DISPLAY } from '../../data/microgreens';
import BotanicalImage from './BotanicalImage';

interface RootsCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: RootsCartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function RootsCartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: RootsCartDrawerProps) {
  const [deliveryArea, setDeliveryArea] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalBoxes = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalGrams = totalBoxes * 30;

  const whatsappUrl = buildWhatsAppOrderUrl(items, deliveryArea);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          {/* Slide-over Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-[#f8f7f4] border-l border-[rgba(26,26,26,0.1)] h-full flex flex-col shadow-2xl text-[#1a1a1a] font-geist"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-[rgba(26,26,26,0.08)] flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif-cormorant text-2xl font-light text-[#1a1a1a]">
                    Harvest Cart
                  </h3>
                  <p className="font-geist-mono text-[10px] text-[#3d5a45] uppercase tracking-wider">
                    {totalBoxes} {totalBoxes === 1 ? 'BOX' : 'BOXES'} ({totalGrams}G FRESH)
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#f8f7f4] transition-colors text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
                aria-label="Close cart drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white border border-[rgba(26,26,26,0.08)] mx-auto flex items-center justify-center text-[#1a1a1a]/40">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-serif-cormorant text-2xl text-[#1a1a1a]">
                      Your Harvest Cart is Empty
                    </h4>
                    <p className="text-xs text-[#1a1a1a]/60 mt-1 max-w-xs mx-auto leading-relaxed font-light">
                      Choose from our 8 Bengaluru-grown microgreens varieties. Harvested on demand for living potency.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="btn-round gap-1.5 py-2.5 px-6 text-xs mt-2"
                  >
                    <span>Browse Fresh Varieties</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="space-y-3">
                    {items.map(item => (
                      <div
                        key={item.product.id}
                        className="bg-white border border-[rgba(26,26,26,0.08)] rounded-sm p-3.5 flex items-center justify-between gap-3 shadow-2xs"
                      >
                        {/* Circular Thumbnail Crop - edge to edge fill */}
                        <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[rgba(26,26,26,0.12)] relative">
                          <BotanicalImage
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            aspectRatio="square"
                            rounded="rounded-full"
                            varietyName={item.product.name}
                            className="w-full h-full"
                            imgClassName="w-full h-full object-cover object-center scale-[1.02]"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif-cormorant text-lg text-[#1a1a1a] truncate leading-snug">
                            {item.product.name}
                          </h4>
                          <p className="font-geist-mono text-[10px] text-[#3d5a45]">
                            ₹{item.product.price}.00 / 30g
                          </p>
                        </div>

                        {/* Quantity Stepper */}
                        <div className="flex items-center gap-2 border border-[rgba(26,26,26,0.12)] rounded-full px-2 py-0.5 bg-[#f8f7f4]">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="w-4 h-4 flex items-center justify-center text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
                            aria-label={`Decrease ${item.product.name} quantity`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-geist font-medium tabular-nums w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="w-4 h-4 flex items-center justify-center text-[#1a1a1a]/60 hover:text-[#1a1a1a]"
                            aria-label={`Increase ${item.product.name} quantity`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-sm font-geist font-semibold text-[#1a1a1a] tabular-nums block">
                            ₹{item.product.price * item.quantity}.00
                          </span>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-[10px] text-[#A65353] hover:underline"
                          >
                            remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Location Input */}
                  <div className="pt-2">
                    <label className="block font-geist-mono text-[10px] opacity-60 text-[#1a1a1a] uppercase tracking-wider mb-1.5">
                      Delivery Location in Bengaluru:
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Indiranagar, Koramangala, HSR Layout"
                      value={deliveryArea}
                      onChange={e => setDeliveryArea(e.target.value)}
                      className="w-full bg-white border border-[rgba(26,26,26,0.12)] rounded-sm px-3.5 py-2.5 text-xs text-[#1a1a1a] placeholder-[#1a1a1a]/40 focus:outline-none focus:border-[#1a1a1a]"
                    />
                    <p className="text-[10px] text-[#1a1a1a]/50 mt-1 font-geist">
                      Harvest delivery to all Bengaluru pincodes (560xxx).
                    </p>
                  </div>

                  {/* WhatsApp Order Preview */}
                  <div className="bg-white border border-[rgba(26,26,26,0.08)] p-3.5 text-xs space-y-1.5 rounded-sm">
                    <div className="flex items-center gap-1.5 font-geist-mono text-[10px] text-[#3d5a45] uppercase tracking-wider">
                      <MessageCircle className="w-3 h-3 text-[#25D366]" />
                      <span>WhatsApp Order Preview</span>
                    </div>
                    <div className="font-geist-mono text-[10px] text-[#1a1a1a]/70 bg-[#f8f7f4] p-2.5 border border-[rgba(26,26,26,0.06)] whitespace-pre-wrap leading-relaxed max-h-28 overflow-y-auto">
                      {`🌱 Roots by Fitopus — Microgreens Order\n` +
                        items.map(i => `• ${i.product.name} (30g) × ${i.quantity} = ₹${i.product.price * i.quantity}`).join('\n') +
                        `\nTotal: ₹${subtotal}.00 | Delivery: ${deliveryArea || 'Bengaluru'}`}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Drawer Footer with Subtotal & WhatsApp CTA */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[rgba(26,26,26,0.08)] bg-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-geist text-sm text-[#1a1a1a]/60">Estimated Total:</span>
                  <div className="text-right">
                    <span className="font-serif-cormorant text-3xl font-light text-[#1a1a1a] tabular-nums">
                      ₹{subtotal}.00
                    </span>
                    <span className="font-geist-mono text-[9px] text-[#3d5a45] block">
                      Day-of harvest pricing
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-round w-full bg-[#1a1a1a] text-white hover:bg-[#3d5a45] hover:border-[#3d5a45] py-3.5 gap-2 text-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Send Order to WhatsApp ({WHATSAPP_DISPLAY})</span>
                </a>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
