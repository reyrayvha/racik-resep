import type { Recipe, RecipeSummary } from '../types/recipe';

const CUISINE_LABELS: Record<string, string> = {
  Italian: 'Italia',
  Asian: 'Asia',
  American: 'Amerika',
  Mexican: 'Meksiko',
  Mediterranean: 'Mediterania',
  Pakistani: 'Pakistan',
  Japanese: 'Jepang',
  Moroccan: 'Maroko',
  Korean: 'Korea',
  Greek: 'Yunani',
  Thai: 'Thailand',
  Indian: 'India',
  Turkish: 'Turki',
  Russian: 'Rusia',
  Lebanese: 'Lebanon',
  Brazilian: 'Brasil',
  Spanish: 'Spanyol',
  Vietnamese: 'Vietnam',
  Cocktail: 'Koktail',
  Hawaiian: 'Hawaii',
};

const DIFFICULTY_LABELS: Record<string, string> = {
  Easy: 'Mudah',
  Medium: 'Sedang',
  Hard: 'Sulit',
};

const MEAL_LABELS: Record<string, string> = {
  Breakfast: 'Sarapan',
  Lunch: 'Makan siang',
  Dinner: 'Makan malam',
  Snack: 'Camilan',
  Dessert: 'Hidangan penutup',
  'Side Dish': 'Pendamping',
  Appetizer: 'Pembuka',
  Beverage: 'Minuman',
};

export const cuisineLabel = (value: string) => CUISINE_LABELS[value] ?? value;
export const difficultyLabel = (value: string) => DIFFICULTY_LABELS[value] ?? value;
export const mealLabel = (value: string) => MEAL_LABELS[value] ?? value;

export const totalMinutes = (recipe: Pick<Recipe, 'prepTimeMinutes' | 'cookTimeMinutes'>) =>
  recipe.prepTimeMinutes + recipe.cookTimeMinutes;

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} menit`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} jam` : `${hours} jam ${rest} menit`;
}

export function toSummary(recipe: Recipe): RecipeSummary {
  return {
    id: recipe.id,
    name: recipe.name,
    image: recipe.image,
    cuisine: recipe.cuisine,
    difficulty: recipe.difficulty,
    rating: recipe.rating,
    totalMinutes: totalMinutes(recipe),
  };
}

const dateFormatter = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
export const formatDate = (iso: string) => dateFormatter.format(new Date(iso));
