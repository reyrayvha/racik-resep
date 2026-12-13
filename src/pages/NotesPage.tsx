import { Link } from 'react-router';
import { NoteCard } from '../components/notes/NoteCard';
import { EmptyState } from '../components/ui/StatusMessage';
import { useCollection } from '../hooks/useCollection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotesPage() {
  useDocumentTitle('Catatan masak');
  const { notes, deleteNote } = useCollection();

  if (notes.length === 0) {
    return (
      <EmptyState
        title="Belum ada catatan masak"
        action={
          <Link to="/resep" className="button button--primary">
            Pilih resep untuk dicoba
          </Link>
        }
      >
        <p>Buka salah satu resep, lalu isi form “Catatan masakmu” di bagian bawahnya.</p>
      </EmptyState>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={deleteNote} showRecipe />
      ))}
    </div>
  );
}
