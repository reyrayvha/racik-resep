/** Bentuk data resep sesuai respons DummyJSON (https://dummyjson.com/docs/recipes). */
export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
}

export interface RecipeListResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

/** Ringkasan resep yang disimpan di localStorage untuk halaman favorit. */
export interface RecipeSummary {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
  rating: number;
  totalMinutes: number;
}

/** Pilihan untuk menyaring resep, diambil dari seluruh data API. */
export interface RecipeFacets {
  cuisines: { value: string; count: number }[];
  difficulties: string[];
  mealTypes: string[];
}

export type SortOption = 'rating' | 'nama-az' | 'nama-za' | 'tercepat' | 'kalori-rendah';

/** State pencarian yang disimpan di query string URL. */
export interface RecipeFilters {
  q: string;
  kategori: string;
  kesulitan: string;
  waktu: string;
  sort: SortOption;
  page: number;
}

export interface CookingNote {
  id: string;
  recipeId: number;
  recipeName: string;
  title: string;
  body: string;
  score: number;
  createdAt: string;
}
