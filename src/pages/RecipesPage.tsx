import { useMemo } from 'react';
import { FilterBar } from '../components/recipe/FilterBar';
import { RecipeGrid } from '../components/recipe/RecipeGrid';
import { Pagination } from '../components/ui/Pagination';
import { SearchBar } from '../components/ui/SearchBar';
import { SkeletonGrid } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StatusMessage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useRecipeQuery } from '../hooks/useRecipeQuery';
import { useRecipeFacets, useRecipes } from '../hooks/useRecipes';
import { cuisineLabel, toSummary } from '../utils/labels';
import { filterAndSort, hasActiveFilters, paginate } from '../utils/recipeQuery';

export function RecipesPage() {
  const { filters, update, reset } = useRecipeQuery();
  const recipes = useRecipes(filters.q);
  const facets = useRecipeFacets();

  useDocumentTitle(filters.q ? `Cari “${filters.q}”` : 'Semua resep');

  const result = useMemo(() => {
    if (!recipes.data) return null;
    return paginate(filterAndSort(recipes.data, filters), filters.page);
  }, [recipes.data, filters]);

  const heading = filters.q
    ? `Hasil untuk “${filters.q}”`
    : filters.kategori
      ? `Masakan ${cuisineLabel(filters.kategori)}`
      : 'Semua resep';

  return (
    <div className="container section">
      <header className="page-head">
        <h1 className="page-title">{heading}</h1>
        <p className="page-lead" aria-live="polite">
          {result
            ? result.totalItems > 0
              ? `Menampilkan ${result.start}–${result.end} dari ${result.totalItems} resep.`
              : 'Tidak ada resep yang cocok.'
            : recipes.loading
              ? 'Mengambil resep…'
              : ''}
        </p>
      </header>

      <div className="toolbar">
        <SearchBar key={filters.q} initialValue={filters.q} onSearch={(q) => update({ q })} />
        <FilterBar filters={filters} facets={facets.data} onChange={update} />
        {hasActiveFilters(filters) && (
          <button type="button" className="button button--quiet toolbar__reset" onClick={reset}>
            Hapus semua filter
          </button>
        )}
      </div>

      {recipes.loading && <SkeletonGrid count={6} />}

      {recipes.error && <ErrorState message={recipes.error.message} onRetry={recipes.reload} />}

      {result && result.totalItems === 0 && (
        <EmptyState
          title="Resep yang kamu cari belum ada"
          action={
            <button type="button" className="button button--primary" onClick={reset}>
              Lihat semua resep
            </button>
          }
        >
          <p>
            Coba kata kunci yang lebih umum dalam bahasa Inggris, misalnya <em>chicken</em>,{' '}
            <em>pasta</em>, atau <em>salad</em>, atau longgarkan filter masakan dan kesulitan.
          </p>
        </EmptyState>
      )}

      {result && result.totalItems > 0 && (
        <>
          <RecipeGrid recipes={result.items.map(toSummary)} />
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            onChange={(page) => update({ page })}
          />
        </>
      )}
    </div>
  );
}
