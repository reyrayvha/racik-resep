import { createContext } from 'react';
import type { CookingNote, RecipeSummary } from '../types/recipe';

export type NewCookingNote = Omit<CookingNote, 'id' | 'createdAt'>;

export interface CollectionContextValue {
  favorites: RecipeSummary[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (recipe: RecipeSummary) => void;
  notes: CookingNote[];
  notesFor: (recipeId: number) => CookingNote[];
  addNote: (note: NewCookingNote) => void;
  deleteNote: (id: string) => void;
}

/** Global state: resep favorit dan catatan masak, dipakai di banyak halaman. */
export const CollectionContext = createContext<CollectionContextValue | null>(null);
