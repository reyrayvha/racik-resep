import { useCallback, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CookingNote, RecipeSummary } from '../types/recipe';
import { CollectionContext, type NewCookingNote } from './CollectionContext';

function createId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

const isSummaryList = (v: unknown): v is RecipeSummary[] =>
  Array.isArray(v) &&
  v.every((r) => isObject(r) && typeof r.id === 'number' && typeof r.name === 'string');

const isNoteList = (v: unknown): v is CookingNote[] =>
  Array.isArray(v) &&
  v.every(
    (n) =>
      isObject(n) &&
      typeof n.id === 'string' &&
      typeof n.recipeId === 'number' &&
      typeof n.title === 'string' &&
      typeof n.body === 'string',
  );

const EMPTY_FAVORITES: RecipeSummary[] = [];
const EMPTY_NOTES: CookingNote[] = [];

export function CollectionProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage('racik:favorit', EMPTY_FAVORITES, isSummaryList);
  const [notes, setNotes] = useLocalStorage('racik:catatan', EMPTY_NOTES, isNoteList);

  const isFavorite = useCallback(
    (id: number) => favorites.some((recipe) => recipe.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback(
    (recipe: RecipeSummary) =>
      setFavorites((prev) =>
        prev.some((r) => r.id === recipe.id)
          ? prev.filter((r) => r.id !== recipe.id)
          : [recipe, ...prev],
      ),
    [setFavorites],
  );

  const notesFor = useCallback(
    (recipeId: number) => notes.filter((note) => note.recipeId === recipeId),
    [notes],
  );

  const addNote = useCallback(
    (note: NewCookingNote) =>
      setNotes((prev) => [
        { ...note, id: createId(), createdAt: new Date().toISOString() },
        ...prev,
      ]),
    [setNotes],
  );

  const deleteNote = useCallback(
    (id: string) => setNotes((prev) => prev.filter((note) => note.id !== id)),
    [setNotes],
  );

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, notes, notesFor, addNote, deleteNote }),
    [favorites, isFavorite, toggleFavorite, notes, notesFor, addNote, deleteNote],
  );

  return <CollectionContext.Provider value={value}>{children}</CollectionContext.Provider>;
}
