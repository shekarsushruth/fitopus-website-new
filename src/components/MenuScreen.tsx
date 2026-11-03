import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MealType } from '../types';

interface MenuItem {
  id: string;
  title: string;
  category: MealType;
  kcal: number;
  protein: string;
  carbs: string;
  fats: string;
  isVeg: boolean;
  image: string;
  tags: string[];
  description: string;
}

const MENU_DATA: MenuItem[] = [
  // Breakfast
  { 
    id: 'b1',
    title: 'Moong Keema Dosa with Coconut Mint Chutney', 
    category: 'Breakfast', 
    kcal: 380,
    protein: '22g',
    carbs: '44g',
    fats: '12g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700&auto=format&fit=crop&q=80', 
    tags: ['High Protein', 'Gluten Free'],
    description: 'Crisp green gram crepe filled with lightly spiced cottage cheese crumble.'
  },
  { 
    id: 'b2',
    title: 'Herb Grilled Tikka Sourdough Sandwich', 
    category: 'Breakfast', 
    kcal: 440,
    protein: '28g',
    carbs: '48g',
    fats: '14g',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700&auto=format&fit=crop&q=80', 
    tags: ['High Protein', 'Whole Grain'],
    description: 'Artisanal sourdough toast layered with lean spiced chicken breast and fresh mint spread.'
  },
  { 
    id: 'b3',
    title: 'Dark Chocolate & Rolled Oats High-Protein Pancake', 
    category: 'Breakfast', 
    kcal: 410,
    protein: '25g',
    carbs: '52g',
    fats: '10g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=700&auto=format&fit=crop&q=80', 
    tags: ['Antioxidant', 'Sweet Morning'],
    description: '100% whole oat flour infused with 70% dark cocoa and whey isolate, served with wild honey.'
  },
  { 
    id: 'b4',
    title: 'Spiced Paneer/Egg Scramble & Seeded Toast', 
    category: 'Breakfast', 
    kcal: 390,
    protein: '26g',
    carbs: '32g',
    fats: '16g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=700&auto=format&fit=crop&q=80', 
    tags: ['Keto Friendly', 'Bioavailable'],
    description: 'Farm-fresh scrambled eggs or crumbled paneer with bell peppers, turmeric, and microgreens.'
  },
  
  // Lunch
  { 
    id: 'l1',
    title: 'Mexican Spiced Brown Rice with Grilled Mushrooms & Tofu', 
    category: 'Lunch', 
    kcal: 510,
    protein: '32g',
    carbs: '62g',
    fats: '14g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700&auto=format&fit=crop&q=80', 
    tags: ['Slow Digesting', 'Fiber Rich'],
    description: 'Smoky Chipotle seasoned brown rice tossed with black beans, charred corn, and roasted protein.'
  },
  { 
    id: 'l2',
    title: 'Spiced Grilled Chicken Breast with Herb Pulav', 
    category: 'Lunch', 
    kcal: 560,
    protein: '42g',
    carbs: '54g',
    fats: '15g',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700&auto=format&fit=crop&q=80', 
    tags: ['Lean Muscle', 'Customer Favorite'],
    description: '200g tender marinated chicken breast over aromatic cumin rice with steamed farm beans.'
  },
  { 
    id: 'l3',
    title: 'Spinach Sweet Corn & Edamame Quinoa Bowl', 
    category: 'Lunch', 
    kcal: 480,
    protein: '29g',
    carbs: '58g',
    fats: '12g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop&q=80', 
    tags: ['Superfood', 'Heart Healthy'],
    description: 'Nutrient-packed trio of spinach purée, crisp corn, and high-protein edamame on tricolor quinoa.'
  },
  
  // Dinner
  { 
    id: 'd1',
    title: 'Peri Peri Whole Wheat Protein Wrap', 
    category: 'Dinner', 
    kcal: 430,
    protein: '30g',
    carbs: '42g',
    fats: '12g',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700&auto=format&fit=crop&q=80', 
    tags: ['Zesty', 'Clean Recovery'],
    description: 'Stoneground wheat wrap packed with peri peri seasoned chicken or paneer, purple cabbage, and yogurt dressing.'
  },
  { 
    id: 'd2',
    title: 'Creamy Avocado Herb & Broccoli Grain Bowl', 
    category: 'Dinner', 
    kcal: 420,
    protein: '24g',
    carbs: '38g',
    fats: '16g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&auto=format&fit=crop&q=80', 
    tags: ['Light Dinner', 'Antioxidant'],
    description: 'Steamed florets, toasted walnuts, and avocado dressing on a light bed of pearl barley.'
  },
  { 
    id: 'd3',
    title: 'Charred Chicken / Tofu Ranch Toss with Crisp Greens', 
    category: 'Dinner', 
    kcal: 390,
    protein: '35g',
    carbs: '22g',
    fats: '14g',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&auto=format&fit=crop&q=80', 
    tags: ['Low Carb', 'High Satiety'],
    description: 'Crisp romaine, cherry tomatoes, cucumbers, and charred breast slices with house Greek yogurt ranch.'
  },
];

interface MenuScreenProps {
  onBack: () => void;
  onSelectPlan: () => void;
}

export default function MenuScreen({ onBack, onSelectPlan }: MenuScreenProps) {
  const [activeTab, setActiveTab] = useState<'All' | MealType>('All');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg'>('All');

  const filteredItems = MENU_DATA.filter(item => {
    const matchesTab = activeTab === 'All' || item.category === activeTab;
    const matchesDiet = dietFilter === 'All' 
      ? true 
      : dietFilter === 'Veg' ? item.isVeg : !item.isVeg;
    return matchesTab && matchesDiet;
  });

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-header border-b border-outline-variant/10 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-surface-container-highest transition-colors"
              title="Return to Home"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
            </button>
            <span className="text-2xl font-black text-on-surface italic font-headline tracking-tighter">
              FitOpus Menu
            </span>
          </div>

          <button 
            onClick={onSelectPlan}
            className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-headline font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-xs"
          >
            Start Subscription →
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-secondary block">
              Chef Prepared · Rotated Weekly
            </span>
            <h1 className="text-4xl md:text-6xl font-headline font-black text-on-surface tracking-tight">
              Food you'll actually look forward to eating.
            </h1>
            <p className="text-base text-on-surface-variant max-w-2xl font-medium">
              Every dish is crafted by culinary chefs in collaboration with certified nutritionists. We balance macros without stripping flavor.
            </p>
          </motion.div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-outline-variant/20">
            {/* Meal Time Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-surface-container-low rounded-full border border-outline-variant/30">
              {(['All', 'Breakfast', 'Lunch', 'Dinner'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === tab 
                      ? 'bg-on-surface text-surface shadow-xs' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Veg / Non-Veg Segmented Control */}
            <div className="flex items-center gap-1.5 p-1 bg-surface-container-low rounded-full border border-outline-variant/30">
              {(['All', 'Veg', 'Non-Veg'] as const).map(diet => (
                <button
                  key={diet}
                  onClick={() => setDietFilter(diet)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    dietFilter === diet 
                      ? 'bg-primary-container text-on-primary-container shadow-xs' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {diet === 'All' ? 'All Diets' : diet}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Menu Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${dietFilter}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-surface rounded-3xl overflow-hidden border border-outline-variant/20 shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-60 overflow-hidden relative bg-surface-container">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        item.isVeg 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-amber-100 text-amber-900'
                      }`}>
                        {item.isVeg ? 'Vegetarian' : 'Non-Veg'}
                      </span>
                      <span className="bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-headline font-bold text-on-surface leading-tight mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant font-medium leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Macro pill summary */}
                    <div className="grid grid-cols-4 gap-2 text-center py-2.5 bg-surface-container-low rounded-xl text-xs">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-on-surface-variant/70">Kcal</span>
                        <span className="font-headline font-bold text-on-surface">{item.kcal}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-on-surface-variant/70">Protein</span>
                        <span className="font-headline font-bold text-secondary">{item.protein}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-on-surface-variant/70">Carbs</span>
                        <span className="font-headline font-bold text-on-surface">{item.carbs}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-on-surface-variant/70">Fats</span>
                        <span className="font-headline font-bold text-on-surface">{item.fats}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={onSelectPlan}
                    className="w-full py-3 rounded-full bg-primary-container text-on-primary-container font-headline font-bold text-xs hover:scale-[1.02] active:scale-95 transition-all text-center block shadow-xs"
                  >
                    Include in My Plan →
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA Banner */}
        <section className="mt-20 p-8 md:p-12 bg-[#0f172a] rounded-3xl text-center text-white relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-black">
              Ready to taste the difference?
            </h2>
            <p className="text-sm text-slate-300 font-medium">
              Start with our 3-day trial. Zero long-term commitment. Fresh daily doorstep delivery.
            </p>
            <button 
              onClick={onSelectPlan}
              className="bg-primary-container text-on-primary-container font-headline font-black py-4 px-10 rounded-full text-base hover:scale-105 active:scale-95 transition-all shadow-lg"
            >
              Start 3-Day Trial (₹1,500) →
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
