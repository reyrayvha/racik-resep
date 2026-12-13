import { Link, useRouteError } from 'react-router';
import { ErrorState } from '../components/ui/StatusMessage';

/** Ditampilkan bila terjadi error tak terduga saat merender sebuah route. */
export function RouteErrorPage() {
  const error = useRouteError();
  const message =
    error instanceof Error ? error.message : 'Terjadi kesalahan yang tidak terduga.';

  return (
    <main className="container section" id="konten">
      <ErrorState
        title="Halaman gagal ditampilkan"
        message={message}
        onRetry={() => window.location.reload()}
      />
      <p className="center">
        <Link to="/" className="text-link">
          Kembali ke beranda
        </Link>
      </p>
    </main>
  );
}
