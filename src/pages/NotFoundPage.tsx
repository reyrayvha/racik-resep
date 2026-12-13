import { Link, useLocation } from 'react-router';
import { EmptyState } from '../components/ui/StatusMessage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Halaman tidak ditemukan');
  const { pathname } = useLocation();

  return (
    <div className="container section">
      <EmptyState
        title="Halaman ini tidak ada di buku resep"
        action={
          <>
            <Link to="/" className="button button--primary">
              Ke beranda
            </Link>
            <Link to="/resep" className="button button--quiet">
              Lihat semua resep
            </Link>
          </>
        }
      >
        <p>
          Alamat <code>{pathname}</code> tidak dikenali. Periksa ejaannya atau mulai lagi dari
          beranda.
        </p>
      </EmptyState>
    </div>
  );
}
