import { useEffect, useMemo, useState } from 'react';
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
import {
  DEFAULT_FILTERS,
  filterAndSort,
  hasActiveFilters,
  paginate,
} from '../utils/recipeQuery';

export function RecipesPage() {
  const { filters, update, reset } = useRecipeQuery();
  const recipes = useRecipes(filters.q);
  // Local state: panel filter terbuka/tertutup (hanya berpengaruh di layar kecil).
  const [filtersOpen, setFiltersOpen] = useState(false);
  const activeCount =
    [filters.kategori, filters.kesulitan, filters.waktu].filter(Boolean).length +
    (filters.sort !== DEFAULT_FILTERS.sort ? 1 : 0);
  const facets = useRecipeFacets();


  const result = useMemo(() => {
    if (!recipes.data) return null;
    return paginate(filterAndSort(recipes.data, filters), filters.page);
  }, [recipes.data, filters]);

  // Nomor halaman di URL melebihi jumlah halaman (misalnya ?page=9): samakan URL dengan yang tampil.
  const shownPage = result?.page;
  useEffect(() => {
    if (shownPage !== undefined && shownPage !== filters.page) {
      update({ page: shownPage }, { replace: true });
    }
  }, [shownPage, filters.page, update]);

  const retry = () => {
    recipes.reload();
    if (facets.error) facets.reload();
  };

  const heading = filters.q
    ? `Hasil untuk “${filters.q}”`
    : filters.kategori
      ? `Masakan ${cuisineLabel(filters.kategori)}`
      : 'Semua resep';
  useDocumentTitle(heading);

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
        {/* Di layar kecil filter dilipat supaya daftar resep langsung terlihat. */}
        <button
          type="button"
          className="button button--quiet filters-toggle"
          aria-expanded={filtersOpen}
          aria-controls="panel-filter"
          onClick={() => setFiltersOpen((open) => !open)}
        >
          {filtersOpen ? 'Sembunyikan filter' : 'Filter dan urutan'}
          {activeCount > 0 && <span className="badge">{activeCount}</span>}
        </button>
        <div id="panel-filter" className={`toolbar__panel${filtersOpen ? ' is-open' : ''}`}>
          <FilterBar filters={filters} facets={facets.data} onChange={update} />
          {facets.error && !recipes.error && (
            <p className="toolbar__notice" role="alert">
              Pilihan filter gagal dimuat.{' '}
              <button type="button" className="link-button" onClick={facets.reload}>
                Muat ulang pilihan filter
              </button>
            </p>
          )}
          {hasActiveFilters(filters) && (
            <button type="button" className="button button--quiet toolbar__reset" onClick={reset}>
              Hapus semua filter
            </button>
          )}
        </div>
      </div>

      {recipes.loading && <SkeletonGrid count={6} />}

      {recipes.error && <ErrorState message={recipes.error.message} onRetry={retry} />}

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
