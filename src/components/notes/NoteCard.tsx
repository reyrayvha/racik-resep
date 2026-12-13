import { Link } from 'react-router';
import type { CookingNote } from '../../types/recipe';
import { formatDate } from '../../utils/labels';
import { Icon } from '../ui/Icon';

interface NoteCardProps {
  note: CookingNote;
  onDelete: (id: string) => void;
  /** Tampilkan tautan ke resep (dipakai di halaman Koleksi). */
  showRecipe?: boolean;
}

export function NoteCard({ note, onDelete, showRecipe = false }: NoteCardProps) {
  return (
    <article className="note-card">
      <header className="note-card__header">
        <div>
          <h3 className="note-card__title">{note.title}</h3>
          <p className="note-card__meta">
            {showRecipe && (
              <>
                <Link to={`/resep/${note.recipeId}`}>{note.recipeName}</Link>
                <span aria-hidden="true">, </span>
              </>
            )}
            <time dateTime={note.createdAt}>{formatDate(note.createdAt)}</time>
          </p>
        </div>
        <p className="note-card__score" aria-label={`Nilai ${note.score} dari 5`}>
          <Icon name="star" size={16} className="icon-star" />
          {note.score}/5
        </p>
      </header>
      <p className="note-card__body">{note.body}</p>
      <button
        type="button"
        className="button button--quiet button--small"
        onClick={() => onDelete(note.id)}
      >
        <Icon name="trash" size={16} />
        Hapus catatan
        <span className="visually-hidden">: {note.title}</span>
      </button>
    </article>
  );
}
