export type MealType = 'Breakfast' | 'Lunch' | 'Dinner';

export interface PlanDuration {
  id: string;
  name: string;
  subtitle: string;
  days: number;
  badge?: string;
  isTrial?: boolean;
}

export interface PrimaryGoal {
  id: string;
  name: string;
  tagline: string;
  kcal: number;
  protein: string;
  imageUrl: string;
  description: string;
  sampleDish: string;
}

export interface UserProfile {
  fullName: string;
  phoneNumber: string;
  email?: string;
  deliveryAddress?: string;
  pincode?: string;
  deliverySlot?: 'morning' | 'lunch';
  dietaryNotes?: string;
}

export interface Subscription {
  durationId: string;
  mealsPerDay: MealType[];
  dietaryPreference: 'Vegetarian' | 'Non-Vegetarian';
  primaryGoalId: string;
  totalInvestment: number;
  status: 'draft' | 'active' | 'completed';
}

export interface MicrogreenProduct {
  id: string;
  name: string;
  botanicalName: string;
  flavor: string;
  description: string;
  imageUrl: string;
  keyBenefits: string[];
  pairings: string[];
  netWeight: string; // '30 g'
  price: number; // in INR
  badge?: string;
  accentColor: string;
  tagColor: string;
  stemColor: string;
  nutrientHighlight: string;
  sensoryNotes?: {
    top: string;
    heart: string;
    base: string;
  };
}

export interface RootsCartItem {
  product: MicrogreenProduct;
  quantity: number;
}

export interface AppState {
  step: 'landing' | 'builder' | 'auth' | 'success' | 'menu' | 'roots';
  userProfile: UserProfile | null;
  subscription: Subscription;
}
