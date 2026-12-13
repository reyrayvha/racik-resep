import type { RecipeFacets, RecipeFilters, SortOption } from '../../types/recipe';
import { cuisineLabel, difficultyLabel, mealLabel } from '../../utils/labels';
import { SORT_OPTIONS } from '../../utils/recipeQuery';
import { SelectField } from '../ui/SelectField';

interface FilterBarProps {
  filters: RecipeFilters;
  facets: RecipeFacets | null;
  onChange: (patch: Partial<RecipeFilters>) => void;
}

/** Filter kategori, kesulitan, waktu makan, dan urutan. Semua nilainya tinggal di URL. */
export function FilterBar({ filters, facets, onChange }: FilterBarProps) {
  const cuisines = facets?.cuisines ?? [];
  const difficulties = facets?.difficulties ?? [];
  const meals = facets?.mealTypes ?? [];

  return (
    <div className="filters">
      <SelectField
        label="Masakan"
        value={filters.kategori}
        emptyLabel="Semua masakan"
        disabled={!facets}
        options={cuisines.map((c) => ({ value: c.value, label: cuisineLabel(c.value) }))}
        onChange={(kategori) => onChange({ kategori })}
      />
      <SelectField
        label="Kesulitan"
        value={filters.kesulitan}
        emptyLabel="Semua tingkat"
        disabled={!facets}
        options={difficulties.map((d) => ({ value: d, label: difficultyLabel(d) }))}
        onChange={(kesulitan) => onChange({ kesulitan })}
      />
      <SelectField
        label="Waktu makan"
        value={filters.waktu}
        emptyLabel="Kapan saja"
        disabled={!facets}
        options={meals.map((m) => ({ value: m, label: mealLabel(m) }))}
        onChange={(waktu) => onChange({ waktu })}
      />
      <SelectField
        label="Urutkan"
        value={filters.sort}
        options={SORT_OPTIONS}
        onChange={(sort) => onChange({ sort: sort as SortOption })}
      />
    </div>
  );
}
