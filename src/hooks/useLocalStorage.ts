import { useCallback, useEffect, useRef, useState } from 'react';

/** Pemeriksa bentuk data: data rusak/lama di localStorage tidak boleh membuat aplikasi crash. */
export type Validator<T> = (value: unknown) => value is T;

function parse<T>(raw: string | null, fallback: T, isValid?: Validator<T>): T {
  if (raw === null) return fallback;
  try {
    const value: unknown = JSON.parse(raw);
    if (isValid && !isValid(value)) return fallback;
    return value as T;
  } catch {
    return fallback;
  }
}

function read<T>(key: string, fallback: T, isValid?: Validator<T>): T {
  try {
    return parse(window.localStorage.getItem(key), fallback, isValid);
  } catch {
    return fallback;
  }
}

/**
 * useState yang tersimpan di localStorage.
 * Ikut diperbarui bila nilai yang sama diubah di tab lain.
 */
export function useLocalStorage<T>(key: string, fallback: T, isValid?: Validator<T>) {
  const [value, setValue] = useState<T>(() => read(key, fallback, isValid));
  const fallbackRef = useRef(fallback);
  const validRef = useRef(isValid);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Penyimpanan penuh atau diblokir: aplikasi tetap jalan tanpa menyimpan.
    }
  }, [key, value]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      setValue(parse(event.newValue, fallbackRef.current, validRef.current));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  const update = useCallback((next: T | ((prev: T) => T)) => setValue(next), []);
  return [value, update] as const;
}
