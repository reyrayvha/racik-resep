import type { Recipe, RecipeFacets, RecipeListResponse } from '../types/recipe';
import { getJson } from './http';

/** DummyJSON memakai "Snack" dan "Snacks"; kita satukan supaya filter tidak dobel. */
function normalizeRecipe(recipe: Recipe): Recipe {
  const mealType = [...new Set(recipe.mealType.map((m) => (m === 'Snacks' ? 'Snack' : m)))];
  return { ...recipe, mealType };
}

/** Ambil semua resep, atau hasil pencarian kata kunci bila `query` diisi. */
export async function fetchRecipes(query: string, signal?: AbortSignal): Promise<Recipe[]> {
  const q = query.trim();
  const path = q
    ? `/recipes/search?q=${encodeURIComponent(q)}&limit=0`
    : '/recipes?limit=0';
  const data = await getJson<RecipeListResponse>(path, signal);
  return data.recipes.map(normalizeRecipe);
}

/** Ambil satu resep berdasarkan ID. Melempar ApiError 404 bila tidak ada. */
export async function fetchRecipeById(id: number, signal?: AbortSignal): Promise<Recipe> {
  const recipe = await getJson<Recipe>(`/recipes/${id}`, signal);
  return normalizeRecipe(recipe);
}

/** Resep dengan rating tertinggi untuk beranda. */
export async function fetchTopRecipes(limit: number, signal?: AbortSignal): Promise<Recipe[]> {
  const data = await getJson<RecipeListResponse>(
    `/recipes?sortBy=rating&order=desc&limit=${limit}`,
    signal,
  );
  return data.recipes.map(normalizeRecipe);
}

/** Daftar kategori masakan, tingkat kesulitan, dan waktu makan dari seluruh data. */
export async function fetchRecipeFacets(signal?: AbortSignal): Promise<RecipeFacets> {
  const data = await getJson<RecipeListResponse>(
    '/recipes?limit=0&select=cuisine,difficulty,mealType',
    signal,
  );
  const cuisineCount = new Map<string, number>();
  const difficulties = new Set<string>();
  const mealTypes = new Set<string>();

  for (const raw of data.recipes) {
    const recipe = normalizeRecipe(raw);
    cuisineCount.set(recipe.cuisine, (cuisineCount.get(recipe.cuisine) ?? 0) + 1);
    difficulties.add(recipe.difficulty);
    recipe.mealType.forEach((m) => mealTypes.add(m));
  }

  return {
    cuisines: [...cuisineCount]
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value)),
    difficulties: [...difficulties].sort(),
    mealTypes: [...mealTypes].sort(),
  };
}
