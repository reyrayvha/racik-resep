import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { NoteCard } from '../components/notes/NoteCard';
import { NoteForm } from '../components/notes/NoteForm';
import { FavoriteButton } from '../components/recipe/FavoriteButton';
import { Icon } from '../components/ui/Icon';
import { SkeletonDetail } from '../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../components/ui/StatusMessage';
import { useCollection } from '../hooks/useCollection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useRecipe } from '../hooks/useRecipes';
import { ApiError } from '../services/http';
import type { Recipe } from '../types/recipe';
import {
  cuisineLabel,
  difficultyLabel,
  formatMinutes,
  mealLabel,
  toSummary,
} from '../utils/labels';

/** ID harus bilangan bulat positif; selain itu langsung dianggap tidak ditemukan. */
function parseId(raw: string | undefined): number | null {
  return raw && /^\d+$/.test(raw) && Number(raw) > 0 ? Number(raw) : null;
}

export function RecipeDetailPage() {
  const params = useParams();
  const location = useLocation();
  const id = parseId(params.id);
  const { data: recipe, loading, error, reload } = useRecipe(id);

  const backTo =
    typeof location.state?.from === 'string' &&
    location.state.from.startsWith('/') &&
    !location.state.from.startsWith('//')
      ? location.state.from
      : '/resep';
  const backLabel =
    backTo === '/'
      ? 'Kembali ke beranda'
      : backTo.startsWith('/koleksi')
        ? 'Kembali ke koleksi'
        : 'Kembali ke daftar resep';

  useDocumentTitle(recipe?.name ?? (loading ? 'Memuat resep' : 'Resep tidak ditemukan'));

  const notFound = id === null || (error instanceof ApiError && error.status === 404);

  return (
    <div className="container section">
      <Link to={backTo} className="back-link">
        <Icon name="chevronLeft" size={18} />
        {backLabel}
      </Link>

      {loading && <SkeletonDetail />}

      {notFound && (
        <EmptyState
          title="Resep tidak ditemukan"
          action={
            <Link to="/resep" className="button button--primary">
              Lihat semua resep
            </Link>
          }
        >
          <p>
            Tidak ada resep dengan ID “{params.id}”. Mungkin tautannya salah ketik, atau resepnya
            sudah tidak tersedia.
          </p>
        </EmptyState>
      )}

      {error && !notFound && (
        <ErrorState title="Detail resep gagal dimuat" message={error.message} onRetry={reload} />
      )}

      {/* key: state centang bahan direset saat pindah ke resep lain. */}
      {recipe && <RecipeDetail key={recipe.id} recipe={recipe} />}
    </div>
  );
}

function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const { notesFor, addNote, deleteNote } = useCollection();
  // Local state: bahan yang sudah disiapkan.
  const [checked, setChecked] = useState<Set<number>>(() => new Set());
  const notes = notesFor(recipe.id);

  const toggleIngredient = (index: number) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <article className="detail">
      <div className="detail__top">
        <img
          className="detail__image"
          src={recipe.image}
          alt={`Foto ${recipe.name}`}
          width={640}
          height={640}
        />
        <div className="detail__intro">
          <p className="detail__cuisine">
            Masakan {cuisineLabel(recipe.cuisine)}
            {recipe.mealType.length > 0 && `, untuk ${recipe.mealType.map(mealLabel).join(' atau ').toLowerCase()}`}
          </p>
          <h1 className="detail__title">{recipe.name}</h1>

          <dl className="facts">
            <div className="facts__item">
              <dt>Rating</dt>
              <dd>
                <Icon name="star" size={18} className="icon-star" />
                {recipe.rating.toFixed(1)} <small>({recipe.reviewCount} ulasan)</small>
              </dd>
            </div>
            <div className="facts__item">
              <dt>Persiapan</dt>
              <dd>{formatMinutes(recipe.prepTimeMinutes)}</dd>
            </div>
            <div className="facts__item">
              <dt>Memasak</dt>
              <dd>{formatMinutes(recipe.cookTimeMinutes)}</dd>
            </div>
            <div className="facts__item">
              <dt>Porsi</dt>
              <dd>{recipe.servings} orang</dd>
            </div>
            <div className="facts__item">
              <dt>Kesulitan</dt>
              <dd>{difficultyLabel(recipe.difficulty)}</dd>
            </div>
            <div className="facts__item">
              <dt>Kalori</dt>
              <dd>{recipe.caloriesPerServing} kkal/porsi</dd>
            </div>
          </dl>

          <div className="detail__actions">
            <FavoriteButton recipe={toSummary(recipe)} variant="full" />
          </div>

          {recipe.tags.length > 0 && (
            <ul className="tags" aria-label="Tag">
              {recipe.tags.map((tag) => (
                <li key={tag}>
                  <Link to={`/resep?q=${encodeURIComponent(tag)}`} className="tag">
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="detail__body">
        <section className="panel" aria-labelledby="judul-bahan">
          <div className="panel__head">
            <h2 id="judul-bahan" className="section-title">
              Bahan
            </h2>
            <p className="panel__count" aria-live="polite">
              {checked.size}/{recipe.ingredients.length} siap
            </p>
          </div>
          <ul className="checklist">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${index}-${ingredient}`}>
                <label className="checklist__item">
                  <input
                    type="checkbox"
                    checked={checked.has(index)}
                    onChange={() => toggleIngredient(index)}
                  />
                  <span>{ingredient}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel panel--steps" aria-labelledby="judul-langkah">
          <h2 id="judul-langkah" className="section-title">
            Langkah memasak
          </h2>
          <ol className="steps">
            {recipe.instructions.map((step, index) => (
              <li key={`${index}-${step}`} className="steps__item">
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="notes-section" aria-labelledby="judul-catatan">
        <h2 id="judul-catatan" className="section-title">
          Catatan masakmu
        </h2>
        <p className="section-lead">
          Catat apa yang kamu ubah supaya hasilnya lebih pas di percobaan berikutnya. Catatan
          tersimpan di browser ini.
        </p>
        <div className="notes-layout">
          <NoteForm
            onSave={(values) =>
              addNote({
                recipeId: recipe.id,
                recipeName: recipe.name,
                title: values.title,
                body: values.body,
                score: Number(values.score),
              })
            }
          />
          <div className="notes-list">
            {notes.length === 0 ? (
              <p className="notes-list__empty">
                Belum ada catatan untuk resep ini. Catatan pertamamu akan muncul di sini.
              </p>
            ) : (
              notes.map((note) => <NoteCard key={note.id} note={note} onDelete={deleteNote} />)
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
