import type { RecipeSummary } from '../../types/recipe';
import { RecipeCard } from './RecipeCard';

interface RecipeGridProps {
  recipes: RecipeSummary[];
  /** Jumlah kartu pertama yang fotonya langsung dimuat. */
  eagerCount?: number;
}

export function RecipeGrid({ recipes, eagerCount = 3 }: RecipeGridProps) {
  return (
    <ul className="recipe-grid">
      {recipes.map((recipe, index) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} eager={index < eagerCount} />
        </li>
      ))}
    </ul>
  );
}
