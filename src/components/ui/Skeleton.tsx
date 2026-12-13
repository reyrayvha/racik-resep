/** Kerangka kartu resep selama data dimuat. */
export function SkeletonGrid({ count = 6, label = 'Memuat resep…' }: { count?: number; label?: string }) {
  return (
    <div className="recipe-grid" role="status" aria-live="polite">
      <span className="visually-hidden">{label}</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skeleton-card" aria-hidden="true">
          <div className="skeleton skeleton--image" />
          <div className="skeleton-card__body">
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Kerangka halaman detail resep. */
export function SkeletonDetail() {
  return (
    <div className="detail-skeleton" role="status" aria-live="polite">
      <span className="visually-hidden">Memuat detail resep…</span>
      <div className="skeleton skeleton--hero" aria-hidden="true" />
      <div className="detail-skeleton__text" aria-hidden="true">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--line" />
        <div className="skeleton skeleton--line skeleton--short" />
        <div className="skeleton skeleton--block" />
      </div>
    </div>
  );
}
