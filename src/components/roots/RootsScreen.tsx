import { useState, useEffect } from 'react';
import RootsNavbar from './RootsNavbar';
import RootsHero from './RootsHero';
import RootsCatalog from './RootsCatalog';
import RootsWhySection from './RootsWhySection';
import RootsHowToSection from './RootsHowToSection';
import RootsCartDrawer from './RootsCartDrawer';
import RootsFooter from './RootsFooter';
import { MicrogreenProduct, RootsCartItem } from '../../types';

interface RootsScreenProps {
  onBackToFitopus: () => void;
}

const CART_STORAGE_KEY = 'roots_harvest_cart_v1';

export default function RootsScreen({ onBackToFitopus }: RootsScreenProps) {
  const [cartItems, setCartItems] = useState<RootsCartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.warn('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleAddToCart(product: MicrogreenProduct) {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function handleUpdateQuantity(productId: string, delta: number) {
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as RootsCartItem[]
    );
  }

  function handleRemoveItem(productId: string) {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  }

  function handleClearCart() {
    setCartItems([]);
  }

  function scrollToHarvest() {
    const el = document.getElementById('harvest');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#1a1a1a] font-geist selection:bg-[#1a1a1a] selection:text-[#f8f7f4]">
      {/* Top Navigation */}
      <RootsNavbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onBackToFitopus={onBackToFitopus}
      />

      {/* Main Content */}
      <main>
        {/* Botanical Hero */}
        <RootsHero onExploreHarvest={scrollToHarvest} />

        {/* 8 Microgreens Product Catalog */}
        <RootsCatalog
          onAddToCart={handleAddToCart}
          cartItems={cartItems}
        />

        {/* Why Microgreens Are Amazing (Living Science) */}
        <RootsWhySection />

        {/* How to Enjoy (6 Culinary Ideas) */}
        <RootsHowToSection />
      </main>

      {/* Slide-over WhatsApp Cart Drawer */}
      <RootsCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Roots Footer */}
      <RootsFooter onBackToFitopus={onBackToFitopus} />
    </div>
  );
}
