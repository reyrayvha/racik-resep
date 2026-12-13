import type { Recipe, RecipeFilters, SortOption } from '../types/recipe';
import { totalMinutes } from './labels';

export const PAGE_SIZE = 9;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'rating', label: 'Rating tertinggi' },
  { value: 'nama-az', label: 'Nama A–Z' },
  { value: 'nama-za', label: 'Nama Z–A' },
  { value: 'tercepat', label: 'Paling cepat dimasak' },
  { value: 'kalori-rendah', label: 'Kalori terendah' },
];

export const DEFAULT_FILTERS: RecipeFilters = {
  q: '',
  kategori: '',
  kesulitan: '',
  waktu: '',
  sort: 'rating',
  page: 1,
};

const isSortOption = (value: string | null): value is SortOption =>
  SORT_OPTIONS.some((option) => option.value === value);

/** Baca query string menjadi objek filter yang aman dipakai. */
export function parseFilters(params: URLSearchParams): RecipeFilters {
  const page = Number.parseInt(params.get('page') ?? '', 10);
  const sort = params.get('sort');
  return {
    q: params.get('q')?.trim() ?? '',
    kategori: params.get('kategori') ?? '',
    kesulitan: params.get('kesulitan') ?? '',
    waktu: params.get('waktu') ?? '',
    sort: isSortOption(sort) ? sort : DEFAULT_FILTERS.sort,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

const collator = new Intl.Collator('id');

const comparators: Record<SortOption, (a: Recipe, b: Recipe) => number> = {
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  'nama-az': (a, b) => collator.compare(a.name, b.name),
  'nama-za': (a, b) => collator.compare(b.name, a.name),
  tercepat: (a, b) => totalMinutes(a) - totalMinutes(b),
  'kalori-rendah': (a, b) => a.caloriesPerServing - b.caloriesPerServing,
};

/** Filter dan urutkan resep. Pencarian kata kunci sudah dilakukan di server. */
export function filterAndSort(recipes: Recipe[], filters: RecipeFilters): Recipe[] {
  return recipes
    .filter((r) => !filters.kategori || r.cuisine === filters.kategori)
    .filter((r) => !filters.kesulitan || r.difficulty === filters.kesulitan)
    .filter((r) => !filters.waktu || r.mealType.includes(filters.waktu))
    .sort(comparators[filters.sort]);
}

export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
  start: number;
  end: number;
}

export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE): Page<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const startIndex = (current - 1) * pageSize;
  const pageItems = items.slice(startIndex, startIndex + pageSize);
  return {
    items: pageItems,
    page: current,
    totalPages,
    totalItems: items.length,
    start: pageItems.length ? startIndex + 1 : 0,
    end: startIndex + pageItems.length,
  };
}

export const hasActiveFilters = (f: RecipeFilters) =>
  Boolean(f.q || f.kategori || f.kesulitan || f.waktu);
