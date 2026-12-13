import { useId, useState } from 'react';
import { NOTE_LIMITS, useNoteForm, type NoteFormValues } from '../../hooks/useNoteForm';

interface NoteFormProps {
  onSave: (values: NoteFormValues) => void;
}

const SCORE_OPTIONS = [
  { value: '5', label: '5, wajib dimasak lagi' },
  { value: '4', label: '4, enak' },
  { value: '3', label: '3, lumayan' },
  { value: '2', label: '2, perlu banyak penyesuaian' },
  { value: '1', label: '1, tidak cocok' },
];

/** Form catatan masak: controlled components dengan validasi per field. */
export function NoteForm({ onSave }: NoteFormProps) {
  const [saved, setSaved] = useState(false);
  const { values, errors, isValid, handleChange, handleBlur, handleSubmit } = useNoteForm(
    (valid) => {
      onSave(valid);
      setSaved(true);
    },
  );
  const id = useId();
  const field = (name: keyof NoteFormValues) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: (event: Parameters<typeof handleChange>[0]) => {
      setSaved(false);
      handleChange(event);
    },
    onBlur: handleBlur,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': `${id}-${name}-hint${errors[name] ? ` ${id}-${name}-error` : ''}`,
  });

  const bodyLength = values.body.trim().length;

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <div className="note-form__row">
        <div className={`form-field${errors.title ? ' has-error' : ''}`}>
          <label htmlFor={`${id}-title`}>Judul catatan</label>
          <input type="text" maxLength={NOTE_LIMITS.titleMax + 20} {...field('title')} />
          <p id={`${id}-title-hint`} className="form-field__hint">
            Minimal {NOTE_LIMITS.titleMin} karakter, misalnya “Kurangi garam”.
          </p>
          {errors.title && (
            <p id={`${id}-title-error`} className="form-field__error">
              {errors.title}
            </p>
          )}
        </div>

        <div className={`form-field${errors.score ? ' has-error' : ''}`}>
          <label htmlFor={`${id}-score`}>Nilai pribadi</label>
          <select {...field('score')}>
            <option value="">Pilih nilai</option>
            {SCORE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p id={`${id}-score-hint`} className="form-field__hint">
            Seberapa cocok resep ini untukmu.
          </p>
          {errors.score && (
            <p id={`${id}-score-error`} className="form-field__error">
              {errors.score}
            </p>
          )}
        </div>
      </div>

      <div className={`form-field${errors.body ? ' has-error' : ''}`}>
        <label htmlFor={`${id}-body`}>Isi catatan</label>
        <textarea rows={4} maxLength={NOTE_LIMITS.bodyMax + 50} {...field('body')} />
        <p id={`${id}-body-hint`} className="form-field__hint form-field__hint--split">
          <span>Tulis penyesuaian bahan, waktu, atau hasilnya.</span>
          <span className={bodyLength > NOTE_LIMITS.bodyMax ? 'is-over' : undefined}>
            {bodyLength}/{NOTE_LIMITS.bodyMax}
          </span>
        </p>
        {errors.body && (
          <p id={`${id}-body-error`} className="form-field__error">
            {errors.body}
          </p>
        )}
      </div>

      <div className="note-form__actions">
        <button type="submit" className="button button--primary" disabled={!isValid}>
          Simpan catatan
        </button>
        <p className="note-form__status" role="status">
          {saved ? 'Catatan tersimpan.' : !isValid ? 'Lengkapi ketiga kolom untuk menyimpan.' : ''}
        </p>
      </div>
    </form>
  );
}
