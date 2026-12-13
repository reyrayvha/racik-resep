import { Link, useLocation } from 'react-router';
import type { RecipeSummary } from '../../types/recipe';
import { cuisineLabel, difficultyLabel, formatMinutes } from '../../utils/labels';
import { Icon } from '../ui/Icon';
import { FavoriteButton } from './FavoriteButton';

interface RecipeCardProps {
  recipe: RecipeSummary;
  /** Foto di atas lipatan dimuat segera, sisanya lazy. */
  eager?: boolean;
}

export function RecipeCard({ recipe, eager = false }: RecipeCardProps) {
  const location = useLocation();

  return (
    <article className="recipe-card">
      <div className="recipe-card__media">
        <img
          src={recipe.image}
          alt=""
          width={480}
          height={360}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        <FavoriteButton recipe={recipe} />
      </div>
      <div className="recipe-card__body">
        <p className="recipe-card__cuisine">{cuisineLabel(recipe.cuisine)}</p>
        <h3 className="recipe-card__title">
          {/* Simpan URL daftar (beserta query) agar tombol "Kembali" di detail tahu asalnya. */}
          <Link
            to={`/resep/${recipe.id}`}
            state={{ from: location.pathname + location.search }}
            className="recipe-card__link"
          >
            {recipe.name}
          </Link>
        </h3>
        <ul className="recipe-card__facts" aria-label="Ringkasan resep">
          <li>
            <Icon name="star" size={16} className="icon-star" />
            <span className="visually-hidden">Rating</span> {recipe.rating.toFixed(1)}
          </li>
          <li>
            <Icon name="clock" size={16} />
            {formatMinutes(recipe.totalMinutes)}
          </li>
          <li>{difficultyLabel(recipe.difficulty)}</li>
        </ul>
      </div>
    </article>
  );
}
