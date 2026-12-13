import { Link } from 'react-router';
import { RecipeGrid } from '../components/recipe/RecipeGrid';
import { EmptyState } from '../components/ui/StatusMessage';
import { useCollection } from '../hooks/useCollection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function FavoritesPage() {
  useDocumentTitle('Resep favorit');
  const { favorites } = useCollection();

  if (favorites.length === 0) {
    return (
      <EmptyState
        title="Belum ada resep favorit"
        action={
          <Link to="/resep" className="button button--primary">
            Jelajahi resep
          </Link>
        }
      >
        <p>Tekan ikon hati di kartu resep untuk menyimpannya di sini.</p>
      </EmptyState>
    );
  }

  return <RecipeGrid recipes={favorites} />;
}
