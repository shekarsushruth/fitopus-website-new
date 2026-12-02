import { PlanDuration, PrimaryGoal, MealType } from './types';

export const MEAL_BASE_PRICE = 250; // ₹250 per meal

export const PLAN_DURATIONS: PlanDuration[] = [
  { 
    id: '3day', 
    name: '3-Day Trial', 
    subtitle: 'Zero Long-Term Lock-In', 
    days: 3, 
    badge: 'TRY RISK-FREE',
    isTrial: true 
  },
  { 
    id: '1week', 
    name: '1 Week (Mon–Fri)', 
    subtitle: 'Workweek Habit', 
    days: 5, 
    badge: 'MOST POPULAR' 
  },
  { 
    id: '2week', 
    name: '2 Weeks (Mon–Fri)', 
    subtitle: 'Real Momentum', 
    days: 10 
  },
];

export const PRIMARY_GOALS: PrimaryGoal[] = [
  { 
    id: 'loss', 
    name: 'Lose Weight', 
    tagline: 'Calorie deficit with high satiety',
    kcal: 1350, 
    protein: '55g–70g',
    imageUrl: '/assets/aistudio/fitopus_weight_loss_plan_png_7fddb357.png',
    description: 'Lean proteins, high dietary fiber, and smart carbs that keep you full without calorie spikes.',
    sampleDish: 'Protein Cheela & Ranch Salad'
  },
  { 
    id: 'gain', 
    name: 'Build Muscle', 
    tagline: 'High protein for strength & recovery',
    kcal: 2400, 
    protein: '95g–120g',
    imageUrl: '/assets/aistudio/fitopus_muscle_gain_plan_png_f25f23ef.png',
    description: 'Calorie-dense, clean fuel packed with lean poultry, paneer, whole grains, and recovery micronutrients.',
    sampleDish: 'Mexican Rice Bowl & Loaded Veggie Rice'
  },
  { 
    id: 'balanced', 
    name: 'Eat Balanced', 
    tagline: 'Steady energy throughout workdays',
    kcal: 1800, 
    protein: '70g–85g',
    imageUrl: '/assets/aistudio/fitopus_balanced_diet_plan_png_4ece2505.png',
    description: 'Harmonious split of complex carbs, healthy fats, and quality protein designed to prevent afternoon brain fog.',
    sampleDish: 'Spinach Corn Rice & Peri Peri Wrap'
  },
];

export interface MealItem {
  id: string;
  name: string;
  category: MealType;
  kcal: number;
  protein: string;
  carbs: string;
  fats: string;
  isVeg: boolean;
  image: string;
  tags: string[];
}

export const FEATURED_MEALS: MealItem[] = [
  {
    id: 'moong-keema-dosa',
    name: 'Moong Keema Dosa',
    category: 'Breakfast',
    kcal: 380,
    protein: '33g',
    carbs: '42g',
    fats: '10g',
    isVeg: true,
    image: '/assets/menu/01-moong-keema-dosa.jpg',
    tags: ['High Protein', 'Season 01']
  },
  {
    id: 'tikka-sandwich',
    name: 'Tikka Sandwich',
    category: 'Breakfast',
    kcal: 410,
    protein: '30g',
    carbs: '44g',
    fats: '12g',
    isVeg: true,
    image: '/assets/menu/02-tikka-sandwich.jpg',
    tags: ['Chicken or Paneer', 'High Protein']
  },
  {
    id: 'mexican-rice-bowl',
    name: 'Mexican Rice Bowl',
    category: 'Lunch',
    kcal: 630,
    protein: '40g',
    carbs: '64g',
    fats: '18g',
    isVeg: false,
    image: '/assets/menu/06-mexican-rice-bowl.jpg',
    tags: ['Grilled Chicken', 'Creamy Mushrooms']
  },
  {
    id: 'spinach-corn-rice',
    name: 'Spinach Corn Rice',
    category: 'Lunch',
    kcal: 620,
    protein: '30g',
    carbs: '68g',
    fats: '16g',
    isVeg: true,
    image: '/assets/menu/08-spinach-corn-rice.jpg',
    tags: ['Paneer or Egg Thecha', 'Customer Favorite']
  },
];

export const TESTIMONIALS = [
  {
    quote: "I used to spend 45 minutes every evening cooking and washing pans after 9-hour workdays. Now I open my door at 7:30 AM, lunch and dinner are ready, and I've hit my protein target without thinking.",
    name: "Aditya Narayanan",
    role: "Senior Product Manager, HSR Layout",
    goal: "Weight Loss · 8kg in 3 months",
    verified: true,
  },
  {
    quote: "Most healthy meal services give you bland boiled chicken and soggy veggies. FitOpus actually seasons the food properly. The Peri Peri wrap and Brown Rice bowls are legitimately restaurant-grade.",
    name: "Dr. Priyamvada Rao",
    role: "Resident Physician, Koramangala",
    goal: "Balanced Energy",
    verified: true,
  },
  {
    quote: "I was skeptical about subscribing, so I took the 3-day trial first. Day 2 I was already convinced. It saves me at least ₹4,000 a month compared to ordering random Swiggy lunches.",
    name: "Karan Mehta",
    role: "Tech Lead, Indiranagar",
    goal: "Muscle Gain · 3 meals/day",
    verified: true,
  },
];

export const FAQS = [
  {
    question: "How fresh are the meals when they arrive?",
    answer: "Every meal is freshly cooked between 4:30 AM and 6:30 AM by our professional culinary team in an ISO-compliant commercial kitchen, packed in sealed, food-grade thermal containers, and delivered directly to your doorstep before 8:30 AM."
  },
  {
    question: "Can I try FitOpus for a few days before committing?",
    answer: "Yes, absolutely! That's why we have our 3-Day Trial. You can test the taste, delivery punctuality, and portion sizes for 3 consecutive days at standard pricing without any recurring billing or subscription lock-in."
  },
  {
    question: "How are the calories and protein counted?",
    answer: "Each recipe is designed by certified sports nutritionists with weighed raw ingredients and lab-verified macro profiles. Detailed calories, protein, carbs, and fats are clearly printed on each meal label."
  },
  {
    question: "What areas in Bengaluru do you deliver to?",
    answer: "We currently deliver to all major tech and residential corridors in Bengaluru including Koramangala, Indiranagar, HSR Layout, Bellandur, Whitefield, Marathahalli, Domlur, JP Nagar, and BTM Layout (pincodes starting with 560xxx)."
  },
  {
    question: "Can I pause or skip days if I am traveling?",
    answer: "Yes. Simply notify us via WhatsApp before 6:00 PM the previous evening, and your subscription will be paused and extended without penalty."
  },
  {
    question: "Are there pure vegetarian meal plans?",
    answer: "Yes! When setting up your plan, you can select 'Vegetarian' to ensure 100% plant-based and dairy proteins (paneer, tofu, sprouts, legumes, greek yogurt) prepared in a segregated vegetarian line."
  }
];

export function isBengaluruPincode(pincode: string): boolean {
  const clean = pincode.replace(/\s+/g, '');
  return /^560\d{3}$/.test(clean);
}

export const getPerMealRate = (goalId: string, durationId: string): number => {
  const rates: Record<string, Record<string, number>> = {
    balanced: { '3day': 235, '1week': 220, '2week': 210 },
    loss: { '3day': 245, '1week': 230, '2week': 220 },
    gain: { '3day': 266.67, '1week': 250, '2week': 240 },
  };
  return rates[goalId]?.[durationId] ?? 230;
};

export const calcInvestment = (durationId: string, mealsPerDay: MealType[], goalId: string = 'loss'): number => {
  const days = PLAN_DURATIONS.find(d => d.id === durationId)?.days ?? 5;
  const rate = getPerMealRate(goalId, durationId);
  return Math.round(rate * mealsPerDay.length * days);
};

