/**
 * Lapisan akses HTTP. Semua komponen dan hook memanggil API lewat sini,
 * sehingga pengecekan response.ok dan pesan error ada di satu tempat.
 */
export const API_BASE_URL = 'https://dummyjson.com';

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      signal,
      headers: { Accept: 'application/json' },
    });
  } catch (error) {
    if (isAbortError(error)) throw error;
    throw new ApiError(
      'Tidak bisa terhubung ke server resep. Periksa koneksi internet lalu coba lagi.',
      0,
    );
  }

  if (!response.ok) {
    const message =
      response.status === 404
        ? 'Data yang kamu cari tidak ditemukan.'
        : `Server resep sedang bermasalah (kode ${response.status}). Coba beberapa saat lagi.`;
    throw new ApiError(message, response.status);
  }

  try {
    return (await response.json()) as T;
  } catch (error) {
    if (isAbortError(error)) throw error;
    throw new ApiError('Data dari server tidak bisa dibaca.', response.status);
  }
}
