import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { RecipeFilters } from '../types/recipe';
import { DEFAULT_FILTERS, parseFilters } from '../utils/recipeQuery';

type FilterPatch = Partial<RecipeFilters>;

/**
 * URL state untuk halaman daftar resep: q, kategori, kesulitan, waktu, sort, page.
 * Nilai bawaan tidak ditulis ke URL supaya link tetap pendek dan bisa dibagikan.
 * Setiap perubahan membuat entri history baru, jadi tombol back/forward ikut bekerja.
 */
export function useRecipeQuery() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);

  const update = useCallback(
    (patch: FilterPatch, options: { replace?: boolean } = {}) => {
      const changesPage = 'page' in patch;
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [name, value] of Object.entries(patch)) {
            const isDefault = value === DEFAULT_FILTERS[name as keyof RecipeFilters];
            if (value === '' || value === undefined || isDefault) next.delete(name);
            else next.set(name, String(value));
          }
          // Mengubah pencarian/filter/sort selalu kembali ke halaman 1.
          if (!changesPage) next.delete('page');
          return next;
        },
        // Ganti halaman: gulir ke atas. Ubah filter: posisi gulir tetap.
        // `replace` dipakai untuk koreksi otomatis supaya tidak menambah entri history.
        { preventScrollReset: !changesPage || options.replace, replace: options.replace },
      );
    },
    [setParams],
  );

  const reset = useCallback(() => setParams({}, { preventScrollReset: true }), [setParams]);

  return { filters, update, reset };
}
