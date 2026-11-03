import { MicrogreenProduct, RootsCartItem } from '../types';

export const WHATSAPP_PHONE = '918073104291';
export const WHATSAPP_DISPLAY = '+91 8073104291';

export const MICROGREENS: MicrogreenProduct[] = [
  {
    id: 'sunflower',
    name: 'Sunflower Microgreens',
    botanicalName: 'Helianthus annuus',
    flavor: 'Nutty, juicy, crisp with fresh sunflower seed essence',
    description: 'Thick succulent emerald leaves on crunchy tender stems. One of the heartiest microgreens, boasting complete plant protein and concentrated Vitamin E.',
    imageUrl: '/assets/aistudio/image_3f351e70.png',
    keyBenefits: ['Complete Protein (24%)', 'Vitamin E & Zinc', 'Cellular Health', 'High Chlorophyll'],
    pairings: ['Avocado Sourdough', 'Crunchy Salads', 'Wraps', 'Morning Omelettes'],
    netWeight: '30 g',
    price: 140,
    badge: 'HEARTY CRUNCH',
    accentColor: '#3F5E38',
    tagColor: '#F2EDE4',
    stemColor: '#D3DFCA',
    nutrientHighlight: '4x more Vitamin E than mature greens',
    sensoryNotes: {
      top: 'Sweet raw nuttiness',
      heart: 'Crisp succulent water crunch',
      base: 'Deep chlorophyll mineral finish'
    }
  },
  {
    id: 'peas',
    name: 'Pea Shoots',
    botanicalName: 'Pisum sativum',
    flavor: 'Naturally sweet, delicate with tender curly tendrils',
    description: 'Vibrant green leafy shoots with delicate tendrils that taste remarkably like freshly shelled sweet garden peas. A culinary favorite in top Michelin kitchens.',
    imageUrl: '/assets/microgreens/pea-shoots-opt.jpg',
    keyBenefits: ['Vitamin A & C', 'Folic Acid', 'Bioavailable Iron', 'Lutein for Eyes'],
    pairings: ['Asian Stir Fries', 'Burrata Platters', 'Pasta Garnish', 'Warm Grain Bowls'],
    netWeight: '30 g',
    price: 130,
    badge: 'SWEET & TENDER',
    accentColor: '#2D5534',
    tagColor: '#EFF3EB',
    stemColor: '#CFE3D3',
    nutrientHighlight: '7x more Vitamin C than blueberries',
    sensoryNotes: {
      top: 'Sugar snap sweetness',
      heart: 'Tender herbal freshness',
      base: 'Clean dewy spring finish'
    }
  },
  {
    id: 'radish-white',
    name: 'Radish White',
    botanicalName: 'Raphanus sativus',
    flavor: 'Crisp, peppery, clean daikon zest with instant punch',
    description: 'Distinctive pale stems with emerald cotyledons delivering a bright, spicy wasabi-like kick. Natural digestive enzyme catalyst and palate purifier.',
    imageUrl: '/assets/microgreens/radish-white-opt.jpg',
    keyBenefits: ['Digestive Enzymes', 'Vitamin C Booster', 'Natural Detox', 'Glucosinolates'],
    pairings: ['Fish & Tofu Tacos', 'Sushi Bowls', 'Paneer Sandwiches', 'Cold Gazpacho'],
    netWeight: '30 g',
    price: 120,
    badge: 'ZESTY KICK',
    accentColor: '#455944',
    tagColor: '#F3EFE8',
    stemColor: '#F0F3EE',
    nutrientHighlight: 'Packed with live digestive enzymes',
    sensoryNotes: {
      top: 'Sharp wasabi pepper',
      heart: 'Cool daikon juice',
      base: 'Warm digestive glow'
    }
  },
  {
    id: 'broccoli',
    name: 'Broccoli (Round Green)',
    botanicalName: 'Brassica oleracea var. italica',
    flavor: 'Mild, fresh, earthy brassica with tender bite',
    description: 'The indisputable pinnacle of functional superfoods. Tender round green leaves containing concentrated sulforaphane — the ultimate cellular protector.',
    imageUrl: '/assets/microgreens/broccoli-sprouts-opt.jpg',
    keyBenefits: ['Sulforaphane Giant', 'Immune Defense', 'Vitamin K & Folate', 'Anti-Inflammatory'],
    pairings: ['Green Smoothies', 'Scrambled Eggs / Bhurji', 'Lentil Soups', 'Nourish Bowls'],
    netWeight: '30 g',
    price: 160,
    badge: 'SULFORAPHANE KING',
    accentColor: '#264A2B',
    tagColor: '#EDF2EC',
    stemColor: '#CEE3CC',
    nutrientHighlight: 'Up to 50x more sulforaphane than mature broccoli',
    sensoryNotes: {
      top: 'Mild garden herb',
      heart: 'Tender brassica crunch',
      base: 'Velvety nutrient richness'
    }
  },
  {
    id: 'red-cabbage',
    name: 'Red Cabbage',
    botanicalName: 'Brassica oleracea var. capitata f. rubra',
    flavor: 'Mildly sweet, refreshing brassica crunch with ruby elegance',
    description: 'Gorgeous violet-magenta stems crowned with rich jade-green leaves. Packed with anthocyanin pigments that support heart and vascular health.',
    imageUrl: '/assets/microgreens/red-cabbage-opt.jpg',
    keyBenefits: ['Rich Anthocyanins', 'Vitamin C (6x mature)', 'Vascular Health', 'Gut Microbiome'],
    pairings: ['Crunchy Slaw', 'Artisan Burgers', 'Mezze Hummus Boards', 'Poke Bowls'],
    netWeight: '30 g',
    price: 150,
    badge: 'ANTIOXIDANT RICH',
    accentColor: '#582E47',
    tagColor: '#F5ECEF',
    stemColor: '#E0BED3',
    nutrientHighlight: '40x more Vitamin E and 6x more Vitamin C',
    sensoryNotes: {
      top: 'Fresh sweet violet',
      heart: 'Crisp earthy cabbage',
      base: 'Polyphenol antioxidant warmth'
    }
  },
  {
    id: 'amaranthus',
    name: 'Amaranthus',
    botanicalName: 'Amaranthus tricolor',
    flavor: 'Delicate, earthy, subtle beet-like sweetness with vibrant color',
    description: 'Showstopping ruby-garnet leaves and delicate magenta stems. An ancient Indian super-leaf rich in plant-based iron and natural carotenoids.',
    imageUrl: '/assets/microgreens/amaranth-opt.jpg',
    keyBenefits: ['Plant Bioavailable Iron', 'Beta-Carotene', 'Rutin & Flavonoids', 'Calcium'],
    pairings: ['South Indian Rasam Garnish', 'Gourmet Salads', 'Fresh Mozzarella', 'Bruschetta'],
    netWeight: '30 g',
    price: 170,
    badge: 'RUBY JEWEL',
    accentColor: '#781D42',
    tagColor: '#FAF0F3',
    stemColor: '#F0ADC2',
    nutrientHighlight: 'High natural bio-absorbable iron',
    sensoryNotes: {
      top: 'Subtle beet sweetness',
      heart: 'Tender silken leaf texture',
      base: 'Earthy iron depth'
    }
  },
  {
    id: 'pink-radish',
    name: 'Pink Radish',
    botanicalName: 'Raphanus sativus',
    flavor: 'Crisp, peppery burst with radiant rosy-pink stems',
    description: 'Striking rose-pink stems paired with emerald-green leaves. Provides an invigorating peppery bite that instantly elevates everyday home cooking.',
    imageUrl: '/assets/microgreens/pink-radish-opt.jpg',
    keyBenefits: ['Vitamin B6 & Folate', 'Myrosinase Enzyme', 'Antioxidants', 'Circulatory Support'],
    pairings: ['Hummus & Pita Toast', 'Kathi Wraps', 'Hot Noodle Broths', 'Ceviche'],
    netWeight: '30 g',
    price: 130,
    badge: 'BRIGHT PEPPER',
    accentColor: '#8C314B',
    tagColor: '#FAF1F3',
    stemColor: '#F6B9C7',
    nutrientHighlight: 'Instant metabolic and enzymatic kick',
    sensoryNotes: {
      top: 'Electric rosy pepper',
      heart: 'Juicy garden radish',
      base: 'Invigorating metabolic snap'
    }
  },
  {
    id: 'mix-box',
    name: 'Roots Signature Mix Box',
    botanicalName: 'Curated 4-Variety Blend',
    flavor: 'Harmonious symphony: sweet pea shoots, nutty sunflower, zesty radish & broccoli',
    description: 'The ultimate sampler box. A hand-picked harvest of four complementary varieties providing a complete spectrum of flavors, colors, and micronutrients.',
    imageUrl: '/assets/microgreens/signature-mix-opt.jpg',
    keyBenefits: ['Full Spectrum Nutrition', '4 Balanced Varieties', 'Maximum Culinary Versatility', 'Fresh Day-of-Harvest'],
    pairings: ['Everyday Meal Finisher', 'Dinner Bowls', 'Breakfast Toasts', 'Party Platters'],
    netWeight: '30 g',
    price: 190,
    badge: 'BESTSELLER · BUNDLE',
    accentColor: '#1F2E20',
    tagColor: '#F0ECE1',
    stemColor: '#D7D1BF',
    nutrientHighlight: 'All essential vitamins A, C, E, K + live minerals',
    sensoryNotes: {
      top: 'Sweet pea tendril sparkle',
      heart: 'Nutty sunflower & broccoli crunch',
      base: 'Peppery radish lingering finish'
    }
  }
];

export interface BotanicalPyramidPillar {
  number: string;
  category: string;
  title: string;
  scientificTerm: string;
  metric: string;
  description: string;
  imageUrl: string;
  notes: string[];
}

export const BOTANICAL_PYRAMID: BotanicalPyramidPillar[] = [
  {
    number: '01',
    category: 'VITALITY SPECTRUM',
    title: 'Cellular Density',
    scientificTerm: 'Phytonutrient Concentration',
    metric: 'Up to 40×',
    description: 'Harvested strictly at the primary cotyledon phase, microgreens retain the entire primordial nutrient battery needed to grow an adult plant.',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&auto=format&fit=crop&q=80',
    notes: ['Bioactive polyphenols', 'Concentrated sulforaphane', 'Carotenoids & Lutein']
  },
  {
    number: '02',
    category: 'ACTIVE CATALYST',
    title: 'Living Enzymes',
    scientificTerm: 'Bioavailable Bio-Catalysis',
    metric: '100% Active',
    description: 'Delivered raw and alive within hours of cutting. Natural plant enzymes facilitate superior bioavailability and micronutrient absorption.',
    imageUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&auto=format&fit=crop&q=80',
    notes: ['Active digestive enzymes', 'Living chlorophyll bond', 'Intact raw cell walls']
  },
  {
    number: '03',
    category: 'PURITY ASSURANCE',
    title: 'Zero Residue',
    scientificTerm: 'Pristine Hydroponic Protocol',
    metric: '0 Synthetic Sprays',
    description: 'Grown in an enclosed micro-climate vertical facility in Bengaluru using filtered reverse-osmosis water and sterile coconut coir.',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&auto=format&fit=crop&q=80',
    notes: ['Zero chemical pesticides', 'No heavy metals or runoff', 'Fresh daily harvest']
  }
];

export interface CulinaryRitual {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  chefTechnique: string;
  recommendedGreens: string[];
  imageUrl: string;
}

export const CULINARY_RITUALS: CulinaryRitual[] = [
  {
    number: '01',
    title: 'Morning Sourdough & Toasts',
    subtitle: 'Crisp tactile awakening',
    description: 'Elevate daily avocado mash, poached eggs, or ricotta sourdough. A gentle pinch of Sunflower and Pink Radish brings vibrant peppery crunch and complete plant protein.',
    quote: 'Never cook the greens — crown your toast directly before the first bite.',
    chefTechnique: 'Pinch & Crown: Layer over warm olive oil to release aromatic oils.',
    recommendedGreens: ['Sunflower', 'Pink Radish', 'Pea Shoots'],
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&auto=format&fit=crop&q=80'
  },
  {
    number: '02',
    title: 'Nourish Bowls & Broths',
    subtitle: 'Live warmth contrast',
    description: 'Float delicate Pea Shoots and Amaranthus over hot grain bowls, steaming lentil soups, ramen, or warm curries. The steam gently blooms the cotyledons while leaving them crisp.',
    quote: 'The residual steam releases the botanical aromas without degrading enzymes.',
    chefTechnique: 'Table Garnish: Drop greens onto steaming broth tableside.',
    recommendedGreens: ['Amaranthus', 'Pea Shoots', 'Signature Mix Box'],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&auto=format&fit=crop&q=80'
  },
  {
    number: '03',
    title: 'Cellular Smoothies & Elixirs',
    subtitle: 'Sulforaphane infusion',
    description: 'Blend Broccoli (Round Green) microgreens into cold-pressed citrus or morning fruit smoothies. It delivers up to 50× more sulforaphane than mature florets with zero bitter taste.',
    quote: 'Sulforaphane absorption peaks when microgreens are blended fresh with lemon.',
    chefTechnique: 'Flash Blend: Pulse for 10 seconds to preserve cellular integrity.',
    recommendedGreens: ['Broccoli', 'Sunflower', 'Red Cabbage'],
    imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=900&auto=format&fit=crop&q=80'
  }
];

export interface HowToEnjoyItem {
  id: string;
  title: string;
  subtitle: string;
  tip: string;
  recommendedVarieties: string[];
}

export const HOW_TO_ENJOY: HowToEnjoyItem[] = [
  {
    id: 'salads',
    title: 'Salads & Slaws',
    subtitle: 'Toss in as a base or crisp crowning layer',
    tip: 'Toss pea shoots and sunflower greens directly into olive oil and lemon. They stay crisp far longer than ordinary lettuce.',
    recommendedVarieties: ['Sunflower', 'Pea Shoots', 'Red Cabbage']
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches & Toasts',
    subtitle: 'Elevate sourdough, avocado, and bagels',
    tip: 'Layer a generous handful of Pink Radish or Sunflower over avocado mash or sourdough cheese melt for gourmet crunch.',
    recommendedVarieties: ['Pink Radish', 'Sunflower', 'Radish White']
  },
  {
    id: 'wraps',
    title: 'Wraps & Rolls',
    subtitle: 'Fold inside fresh rotis, kathi rolls, and tacos',
    tip: 'Add spicy Radish White inside warm paneer or chicken wraps right before rolling for clean contrast against warm spices.',
    recommendedVarieties: ['Radish White', 'Amaranthus', 'Pea Shoots']
  },
  {
    id: 'soups',
    title: 'Soups & Dals',
    subtitle: 'Float on hot broth just before serving',
    tip: 'Never boil microgreens! Drop a fresh cluster of Amaranthus or Pea Shoots on steaming tomato soup, ramen, or rasam at the table.',
    recommendedVarieties: ['Amaranthus', 'Pea Shoots', 'Mix Box']
  },
  {
    id: 'smoothies',
    title: 'Green Smoothies',
    subtitle: 'Blend in for potent sulforaphane boost',
    tip: 'Drop a handful of Broccoli microgreens into morning fruit smoothies. It delivers incredible sulforaphane without altering flavor.',
    recommendedVarieties: ['Broccoli', 'Sunflower']
  },
  {
    id: 'bowls',
    title: 'Nourish Bowls & Rice',
    subtitle: 'Top warm quinoa, pulav, and buddha bowls',
    tip: 'Crown your warm grain bowl with the Signature Mix Box. The temperature gently wilts the lower leaves while keeping the tops crunchy.',
    recommendedVarieties: ['Signature Mix Box', 'Broccoli', 'Red Cabbage']
  }
];

export function buildWhatsAppOrderUrl(items: RootsCartItem[], deliveryNotes?: string): string {
  if (items.length === 0) {
    const text = encodeURIComponent(
      `Hello Roots by Fitopus! 🌱\n\nI am interested in ordering fresh microgreens harvested in Bengaluru. Could you please share today's available harvest?`
    );
    return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
  }

  const itemsList = items
    .map(item => `• *${item.product.name}* (30g) × ${item.quantity} = ₹${item.product.price * item.quantity}`)
    .join('\n');

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalBoxes = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalGrams = totalBoxes * 30;

  const notesSection = deliveryNotes?.trim() ? `\n📍 *Delivery / Area:* ${deliveryNotes.trim()}\n` : '';

  const message = [
    `*🌱 Roots by Fitopus — Microgreens Harvest Order*`,
    `--------------------------------------`,
    itemsList,
    `--------------------------------------`,
    `*Total Boxes:* ${items.reduce((s, i) => s + i.quantity, 0)} (${totalGrams}g fresh weight)`,
    `*Order Total: ₹${subtotal}*`,
    notesSection,
    `Please confirm harvest schedule and delivery details to my address in Bengaluru. Thank you! 🙏`
  ].filter(Boolean).join('\n');

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
