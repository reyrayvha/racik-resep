import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';

export interface NoteFormValues {
  title: string;
  score: string;
  body: string;
}

export type NoteFormErrors = Partial<Record<keyof NoteFormValues, string>>;

export const NOTE_LIMITS = {
  titleMin: 3,
  titleMax: 60,
  bodyMin: 10,
  bodyMax: 500,
} as const;

const EMPTY: NoteFormValues = { title: '', score: '', body: '' };

export function validateNote(values: NoteFormValues): NoteFormErrors {
  const errors: NoteFormErrors = {};
  const title = values.title.trim();
  const body = values.body.trim();

  if (!title) errors.title = 'Judul catatan wajib diisi.';
  else if (title.length < NOTE_LIMITS.titleMin)
    errors.title = `Judul minimal ${NOTE_LIMITS.titleMin} karakter.`;
  else if (title.length > NOTE_LIMITS.titleMax)
    errors.title = `Judul maksimal ${NOTE_LIMITS.titleMax} karakter.`;

  if (!values.score) errors.score = 'Pilih nilai dari 1 sampai 5.';

  if (!body) errors.body = 'Isi catatan wajib diisi.';
  else if (body.length < NOTE_LIMITS.bodyMin)
    errors.body = `Isi catatan minimal ${NOTE_LIMITS.bodyMin} karakter (sekarang ${body.length}).`;
  else if (body.length > NOTE_LIMITS.bodyMax)
    errors.body = `Isi catatan maksimal ${NOTE_LIMITS.bodyMax} karakter.`;

  return errors;
}

/**
 * Form state untuk catatan masak: nilai input (controlled), field yang sudah disentuh,
 * dan pesan error per field. Error baru tampil setelah field ditinggalkan (blur)
 * supaya pengguna tidak dimarahi sebelum selesai mengetik.
 */
export function useNoteForm(onValidSubmit: (values: NoteFormValues) => void) {
  const [values, setValues] = useState<NoteFormValues>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof NoteFormValues, boolean>>>({});

  const errors = useMemo(() => validateNote(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) {
      setTouched({ title: true, score: true, body: true });
      return;
    }
    onValidSubmit({ ...values, title: values.title.trim(), body: values.body.trim() });
    setValues(EMPTY);
    setTouched({});
  };

  /** Error yang boleh ditampilkan sekarang (hanya untuk field yang sudah disentuh). */
  const visibleErrors: NoteFormErrors = {};
  (Object.keys(errors) as (keyof NoteFormValues)[]).forEach((field) => {
    if (touched[field]) visibleErrors[field] = errors[field];
  });

  return { values, errors: visibleErrors, isValid, handleChange, handleBlur, handleSubmit };
}
