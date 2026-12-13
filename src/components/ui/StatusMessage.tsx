import type { ReactNode } from 'react';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

/** Pesan saat pengambilan data gagal, dengan tombol "Coba lagi". */
export function ErrorState({ title = 'Resep gagal dimuat', message, onRetry }: ErrorStateProps) {
  return (
    <div className="status status--error" role="alert">
      <h2 className="status__title">{title}</h2>
      <p className="status__text">{message}</p>
      {onRetry && (
        <button type="button" className="button button--primary" onClick={onRetry}>
          Coba lagi
        </button>
      )}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}

/** Pesan saat data kosong, selalu dengan saran langkah berikutnya. */
export function EmptyState({ title, children, action }: EmptyStateProps) {
  return (
    <div className="status status--empty" role="status">
      <div className="status__tiles" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <h2 className="status__title">{title}</h2>
      {children && <div className="status__text">{children}</div>}
      {action && <div className="status__action">{action}</div>}
    </div>
  );
}
