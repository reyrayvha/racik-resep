import { Link, useNavigate } from 'react-router';
import { CuisineTiles } from '../components/recipe/CuisineTiles';
import { RecipeGrid } from '../components/recipe/RecipeGrid';
import { SearchBar } from '../components/ui/SearchBar';
import { SkeletonGrid } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/StatusMessage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useRecipeFacets, useTopRecipes } from '../hooks/useRecipes';
import { toSummary } from '../utils/labels';

export function HomePage() {
  useDocumentTitle('');
  const navigate = useNavigate();
  const facets = useRecipeFacets();
  const top = useTopRecipes(3);

  const handleSearch = (q: string) =>
    navigate(q ? `/resep?q=${encodeURIComponent(q)}` : '/resep');

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 className="hero__title">Mau masak apa hari ini?</h1>
            <p className="hero__lead">
              Cari di antara 50 resep dari berbagai dapur dunia, simpan yang kamu suka, lalu catat
              penyesuaianmu setelah mencobanya.
            </p>
            <SearchBar onSearch={handleSearch} size="large" />
          </div>

          <div className="hero__tiles">
            <h2 className="section-title section-title--small">Mulai dari masakan</h2>
            {facets.loading && <div className="tiles tiles--loading" aria-hidden="true" />}
            {facets.error && (
              <ErrorState
                title="Daftar masakan gagal dimuat"
                message={facets.error.message}
                onRetry={facets.reload}
              />
            )}
            {facets.data && <CuisineTiles cuisines={facets.data.cuisines} />}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section__head">
          <h2 className="section-title">Rating tertinggi</h2>
          <Link to="/resep" className="text-link">
            Lihat semua resep
          </Link>
        </div>
        {top.loading && <SkeletonGrid count={3} />}
        {top.error && <ErrorState message={top.error.message} onRetry={top.reload} />}
        {top.data && <RecipeGrid recipes={top.data.map(toSummary)} />}
      </section>
    </>
  );
}
