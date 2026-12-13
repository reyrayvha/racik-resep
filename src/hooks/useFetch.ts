import { useCallback, useEffect, useRef, useState } from 'react';
import { isAbortError } from '../services/http';

export interface FetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  /** Ulangi permintaan, dipakai oleh tombol "Coba lagi". */
  reload: () => void;
}

interface Settled<T> {
  key: string;
  attempt: number;
  data: T | null;
  error: Error | null;
}

/**
 * Hook generik untuk server state.
 *
 * - `key` menentukan kapan data diambil ulang (misalnya "recipe:5").
 *   Isi `null` untuk tidak mengambil apa pun.
 * - Setiap permintaan memakai AbortController, jadi respons lama yang datang
 *   terlambat (misalnya setelah pengguna pindah halaman) tidak menimpa state.
 * - `loading` diturunkan dari key, sehingga tidak pernah menampilkan data milik key lain.
 */
export function useFetch<T>(
  key: string | null,
  fetcher: (signal: AbortSignal) => Promise<T>,
): FetchResult<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null);
  const [attempt, setAttempt] = useState(0);
  const fetcherRef = useRef(fetcher);

  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  useEffect(() => {
    if (key === null) return;
    const controller = new AbortController();

    fetcherRef
      .current(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setSettled({ key, attempt, data, error: null });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted || isAbortError(error)) return;
        const normalized = error instanceof Error ? error : new Error('Terjadi kesalahan.');
        setSettled({ key, attempt, data: null, error: normalized });
      });

    return () => controller.abort();
  }, [key, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  const isCurrent = key !== null && settled?.key === key && settled.attempt === attempt;
  return {
    data: isCurrent ? settled.data : null,
    error: isCurrent ? settled.error : null,
    loading: key !== null && !isCurrent,
    reload,
  };
}
