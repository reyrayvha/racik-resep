import {
  fetchRecipeById,
  fetchRecipeFacets,
  fetchRecipes,
  fetchTopRecipes,
} from '../services/recipeService';
import { useFetch } from './useFetch';

/** Daftar resep (seluruhnya, atau hasil pencarian kata kunci). */
export function useRecipes(query: string) {
  return useFetch(`recipes:${query}`, (signal) => fetchRecipes(query, signal));
}

/** Satu resep berdasarkan ID. ID tidak valid tidak memicu permintaan. */
export function useRecipe(id: number | null) {
  return useFetch(id === null ? null : `recipe:${id}`, (signal) =>
    fetchRecipeById(id as number, signal),
  );
}

export function useTopRecipes(limit: number) {
  return useFetch(`top:${limit}`, (signal) => fetchTopRecipes(limit, signal));
}

export function useRecipeFacets() {
  return useFetch('facets', fetchRecipeFacets);
}
