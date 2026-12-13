import { useCollection } from '../../hooks/useCollection';
import type { RecipeSummary } from '../../types/recipe';
import { Icon } from '../ui/Icon';

interface FavoriteButtonProps {
  recipe: RecipeSummary;
  /** `icon` untuk di atas foto kartu, `full` untuk tombol berlabel di halaman detail. */
  variant?: 'icon' | 'full';
}

export function FavoriteButton({ recipe, variant = 'icon' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useCollection();
  const active = isFavorite(recipe.id);
  const label = active ? 'Hapus dari favorit' : 'Simpan ke favorit';

  return (
    <button
      type="button"
      className={`favorite favorite--${variant}${active ? ' is-active' : ''}`}
      aria-pressed={active}
      onClick={() => toggleFavorite(recipe)}
      title={variant === 'icon' ? `${label}: ${recipe.name}` : undefined}
    >
      <Icon name="heart" size={variant === 'icon' ? 20 : 18} />
      {variant === 'full' ? (
        <span>{active ? 'Tersimpan di favorit' : 'Simpan ke favorit'}</span>
      ) : (
        <span className="visually-hidden">
          {label}: {recipe.name}
        </span>
      )}
    </button>
  );
}
