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
    imageUrl: '/weight-loss.jpg',
    description: 'Lean proteins, high dietary fiber, and smart carbs that keep you full without calorie spikes.',
    sampleDish: 'Spiced Paneer/Chicken Cheela & Ranch Bowl'
  },
  { 
    id: 'gain', 
    name: 'Build Muscle', 
    tagline: 'High protein for strength & recovery',
    kcal: 2400, 
    protein: '95g–120g',
    imageUrl: '/muscle-gain.jpg',
    description: 'Calorie-dense, clean fuel packed with lean poultry, paneer, whole grains, and recovery micronutrients.',
    sampleDish: 'Peri Peri Grilled Chicken/Tofu with Mexican Brown Rice'
  },
  { 
    id: 'balanced', 
    name: 'Eat Balanced', 
    tagline: 'Steady energy throughout workdays',
    kcal: 1800, 
    protein: '70g–85g',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80',
    description: 'Harmonious split of complex carbs, healthy fats, and quality protein designed to prevent afternoon brain fog.',
    sampleDish: 'Spinach Corn Herb Bowl & Tikka Wrap'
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
    id: 'm1',
    name: 'Moong Dal Keema Dosa with Coconut Dip',
    category: 'Breakfast',
    kcal: 380,
    protein: '22g',
    carbs: '42g',
    fats: '12g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80',
    tags: ['High Protein', 'Gluten Free']
  },
  {
    id: 'm2',
    name: 'Grilled Tikka Sourdough Sandwich',
    category: 'Breakfast',
    kcal: 440,
    protein: '28g',
    carbs: '48g',
    fats: '14g',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
    tags: ['Chef Special', 'Quick Energy']
  },
  {
    id: 'm3',
    name: 'Mexican Brown Rice with Grilled Mushrooms & Paneer',
    category: 'Lunch',
    kcal: 520,
    protein: '32g',
    carbs: '60g',
    fats: '16g',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=80',
    tags: ['Fiber Rich', 'Slow Burn']
  },
  {
    id: 'm4',
    name: 'Spiced Grilled Chicken Breast with Herb Pulav',
    category: 'Lunch',
    kcal: 560,
    protein: '42g',
    carbs: '52g',
    fats: '15g',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&auto=format&fit=crop&q=80',
    tags: ['Lean Muscle', 'Customer Favorite']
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
