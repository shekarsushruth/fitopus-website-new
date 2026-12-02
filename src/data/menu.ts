import { MealType } from '../types';

export type DietAvailability = 'veg' | 'non-veg' | 'both';

export interface SeasonMenuDish {
  number: string;
  id: string;
  title: string;
  subtitle?: string;
  category: MealType;
  kcal: number;
  proteinGrams: number;
  diet: DietAvailability;
  image: string;
}

export const SEASON_01_MENU: SeasonMenuDish[] = [
  {
    number: '01',
    id: 'moong-keema-dosa',
    title: 'Moong Keema Dosa',
    category: 'Breakfast',
    kcal: 380,
    proteinGrams: 33,
    diet: 'veg',
    image: '/assets/menu/01-moong-keema-dosa.jpg',
  },
  {
    number: '02',
    id: 'tikka-sandwich',
    title: 'Tikka Sandwich',
    subtitle: 'Chicken or paneer',
    category: 'Breakfast',
    kcal: 410,
    proteinGrams: 30,
    diet: 'both',
    image: '/assets/menu/02-tikka-sandwich.jpg',
  },
  {
    number: '03',
    id: 'choco-crunch-oats',
    title: 'Choco Crunch Oats',
    category: 'Breakfast',
    kcal: 390,
    proteinGrams: 31,
    diet: 'veg',
    image: '/assets/menu/03-choco-crunch-oats.jpg',
  },
  {
    number: '04',
    id: 'protein-cheela',
    title: 'Protein Cheela',
    subtitle: 'Chicken or paneer',
    category: 'Breakfast',
    kcal: 412,
    proteinGrams: 30,
    diet: 'both',
    image: '/assets/menu/04-protein-cheela.jpg',
  },
  {
    number: '05',
    id: 'broccoli-alfredo-pasta',
    title: 'Broccoli Alfredo Pasta',
    category: 'Lunch',
    kcal: 600,
    proteinGrams: 30,
    diet: 'both',
    image: '/assets/menu/05-broccoli-alfredo-pasta.jpg',
  },
  {
    number: '06',
    id: 'mexican-rice-bowl',
    title: 'Mexican Rice Bowl',
    subtitle: 'Grilled chicken & creamy mushrooms',
    category: 'Lunch',
    kcal: 630,
    proteinGrams: 40,
    diet: 'non-veg',
    image: '/assets/menu/06-mexican-rice-bowl.jpg',
  },
  {
    number: '07',
    id: 'loaded-veggie-rice',
    title: 'Loaded Veggie Rice',
    subtitle: 'Served with chicken or paneer',
    category: 'Lunch',
    kcal: 650,
    proteinGrams: 40,
    diet: 'both',
    image: '/assets/menu/07-loaded-veggie-rice.jpg',
  },
  {
    number: '08',
    id: 'spinach-corn-rice',
    title: 'Spinach Corn Rice',
    subtitle: 'Served with pepper tossed veggies and paneer or egg thecha',
    category: 'Lunch',
    kcal: 620,
    proteinGrams: 30,
    diet: 'both',
    image: '/assets/menu/08-spinach-corn-rice.jpg',
  },
  {
    number: '09',
    id: 'ranch-salad',
    title: 'Ranch Salad',
    subtitle: 'Chicken or paneer',
    category: 'Dinner',
    kcal: 380,
    proteinGrams: 30,
    diet: 'both',
    image: '/assets/menu/09-ranch-salad.jpg',
  },
  {
    number: '10',
    id: 'loaded-veggie-crepe',
    title: 'Loaded Veggie Crepe',
    category: 'Dinner',
    kcal: 480,
    proteinGrams: 27,
    diet: 'veg',
    image: '/assets/menu/10-loaded-veggie-crepe.jpg',
  },
  {
    number: '11',
    id: 'peri-peri-wrap',
    title: 'Peri Peri Wrap',
    category: 'Dinner',
    kcal: 400,
    proteinGrams: 30,
    diet: 'both',
    image: '/assets/menu/11-peri-peri-wrap.jpg',
  },
  {
    number: '12',
    id: 'tacos',
    title: 'Tacos',
    subtitle: 'Chicken or paneer',
    category: 'Dinner',
    kcal: 470,
    proteinGrams: 30,
    diet: 'both',
    image: '/assets/menu/12-tacos.jpg',
  },
];

export const LANDING_PREVIEW_DISH_IDS = [
  'moong-keema-dosa',
  'mexican-rice-bowl',
  'spinach-corn-rice',
  'tacos',
] as const;

export const LANDING_PREVIEW_DISHES: SeasonMenuDish[] = LANDING_PREVIEW_DISH_IDS.map(
  id => SEASON_01_MENU.find(d => d.id === id)!
);

export function getDietLabel(diet: DietAvailability): string {
  if (diet === 'veg') return 'Vegetarian';
  if (diet === 'non-veg') return 'Non-Veg';
  return 'Veg & Non-Veg';
}
