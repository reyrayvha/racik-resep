import { useEffect } from 'react';

/** Mengganti judul tab browser per halaman. */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Racik` : 'Racik — Buku Resep Digital';
  }, [title]);
}
