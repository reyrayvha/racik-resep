import { Link } from 'react-router';
import type { RecipeFacets } from '../../types/recipe';
import { cuisineLabel } from '../../utils/labels';

interface CuisineTilesProps {
  cuisines: RecipeFacets['cuisines'];
  limit?: number;
}

/** Ubin dapur: tiap ubin membuka daftar resep yang sudah tersaring per masakan. */
export function CuisineTiles({ cuisines, limit = 8 }: CuisineTilesProps) {
  return (
    <ul className="tiles">
      {cuisines.slice(0, limit).map((cuisine) => (
        <li key={cuisine.value}>
          <Link
            className="tile"
            to={`/resep?kategori=${encodeURIComponent(cuisine.value)}`}
          >
            {/* Soft hyphen agar nama panjang dipenggal rapi di ubin kecil. */}
            <span className="tile__name">
              {cuisineLabel(cuisine.value).replace('Mediterania', 'Medi­terania')}
            </span>
            <span className="tile__count">{cuisine.count} resep</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
