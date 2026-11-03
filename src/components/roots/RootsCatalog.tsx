import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Plus, MessageCircle } from 'lucide-react';
import { MicrogreenProduct, RootsCartItem } from '../../types';
import { MICROGREENS, buildWhatsAppOrderUrl } from '../../data/microgreens';
import BotanicalImage from './BotanicalImage';

interface RootsCatalogProps {
  onAddToCart: (product: MicrogreenProduct) => void;
  cartItems: RootsCartItem[];
}

const PRODUCT_TAGS: Record<string, string> = {
  sunflower: '01. Nutty',
  'radish-white': '02. Zesty',
  broccoli: '03. Superfood',
  'mix-box': '04. Bestseller',
  peas: '05. Sweet Tendril',
  'red-cabbage': '06. Antioxidant',
  amaranthus: '07. Ruby Mineral',
  'pink-radish': '08. Vibrant Pepper',
};

export default function RootsCatalog({ onAddToCart, cartItems }: RootsCatalogProps) {
  const [addedId, setAddedId] = useState<string | null>(null);

  function handleAdd(product: MicrogreenProduct) {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId(prev => (prev === product.id ? null : prev));
    }, 1200);
  }

  function getItemCartCount(productId: string) {
    const item = cartItems.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  }

  // Pair up products into pairs of 2 for the Variation 3 divider rows
  const pairs: [MicrogreenProduct, MicrogreenProduct][] = [];
  for (let i = 0; i < MICROGREENS.length; i += 2) {
    if (MICROGREENS[i] && MICROGREENS[i + 1]) {
      pairs.push([MICROGREENS[i], MICROGREENS[i + 1]]);
    }
  }

  return (
    <section id="harvest" className="bg-white py-24 sm:py-36 border-t border-[rgba(26,26,26,0.08)]">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-14">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 mb-20">
          <h2 className="font-serif-cormorant font-light text-5xl sm:text-6xl text-[#1a1a1a] tracking-tight">
            The Collection
          </h2>
          <p className="font-geist-mono opacity-60 text-[#1a1a1a]">
            Standard 30G Boxes · Day of Harvest
          </p>
        </div>

        {/* Product Grid in Paired Rows with Hairline Dividers */}
        <div className="space-y-0">
          {pairs.map((pair, pIdx) => (
            <div key={pIdx}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                {pair.map(product => {
                  const countInCart = getItemCartCount(product.id);
                  const isJustAdded = addedId === product.id;
                  const singleItemWhatsAppUrl = buildWhatsAppOrderUrl([{ product, quantity: 1 }]);
                  const tag = PRODUCT_TAGS[product.id] || 'Fresh Variety';

                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 items-center group"
                    >
                      {/* Circular Portrait Image Crop (Exact Variation 3 Spec - edge to edge fill) */}
                      <div className="aspect-square w-full rounded-full overflow-hidden border border-[rgba(26,26,26,0.12)] relative shadow-xs">
                        <BotanicalImage
                          src={product.imageUrl}
                          alt={product.name}
                          aspectRatio="square"
                          rounded="rounded-full"
                          varietyName={product.name}
                          netWeight={product.netWeight}
                          accentColor={product.accentColor}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover object-center scale-[1.02] group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>

                      {/* Product Content Details */}
                      <div>
                        <p className="font-geist-mono text-[#3d5a45] font-semibold opacity-100">
                          {tag}
                        </p>
                        <h3 className="font-serif-cormorant text-3xl sm:text-4xl text-[#1a1a1a] my-2 leading-tight">
                          {product.name}
                        </h3>
                        <p className="text-sm text-[#1a1a1a]/70 font-geist mb-5 leading-relaxed">
                          {product.flavor}
                        </p>

                        <div className="font-semibold text-lg font-geist text-[#1a1a1a] mb-5 tabular-nums flex items-center gap-3">
                          <span>₹{product.price}.00</span>
                          {countInCart > 0 && (
                            <span className="font-geist-mono text-[10px] text-[#3d5a45] bg-[#3d5a45]/10 px-2.5 py-0.5 rounded-full">
                              {countInCart} in cart
                            </span>
                          )}
                        </div>

                        {/* Action Buttons: .btn-round Reserve + WhatsApp */}
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            onClick={() => handleAdd(product)}
                            className={`btn-round py-2.5 px-6 text-xs transition-all ${
                              isJustAdded ? 'bg-[#3d5a45] text-white border-[#3d5a45]' : ''
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5 mr-1" />
                                <span>Reserved</span>
                              </>
                            ) : (
                              <span>Reserve Box</span>
                            )}
                          </button>

                          <a
                            href={singleItemWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-full border border-[rgba(26,26,26,0.18)] hover:border-[#25D366] text-[#1a1a1a] hover:text-[#25D366] transition-colors inline-flex items-center justify-center"
                            title="Order directly on WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4 text-[#25D366]" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Variation 3 Divider between rows */}
              {pIdx < pairs.length - 1 && (
                <div className="h-[1px] bg-[rgba(26,26,26,0.08)] my-16 sm:my-20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
