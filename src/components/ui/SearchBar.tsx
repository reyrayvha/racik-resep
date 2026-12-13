import { useId, useState, type FormEvent } from 'react';
import { Icon } from './Icon';

interface SearchBarProps {
  /** Nilai awal, biasanya dari parameter `q` di URL. */
  initialValue?: string;
  onSearch: (value: string) => void;
  placeholder?: string;
  size?: 'regular' | 'large';
}

/**
 * Kotak pencarian (controlled component). Pencarian dikirim saat Enter/tombol ditekan,
 * supaya setiap pencarian menjadi satu entri history yang rapi.
 * Pemanggil memberi `key` dari nilai URL agar input ikut berubah saat back/forward.
 */
export function SearchBar({
  initialValue = '',
  onSearch,
  placeholder = 'Cari resep, misalnya pasta atau curry',
  size = 'regular',
}: SearchBarProps) {
  const [value, setValue] = useState(initialValue);
  const inputId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(value.trim());
  };

  const handleClear = () => {
    setValue('');
    if (initialValue) onSearch('');
  };

  return (
    <form role="search" className={`search search--${size}`} onSubmit={handleSubmit}>
      <label htmlFor={inputId} className="visually-hidden">
        Cari resep
      </label>
      <Icon name="search" className="search__icon" />
      <input
        id={inputId}
        type="search"
        name="q"
        className="search__input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
      />
      {value && (
        <button type="button" className="search__clear" onClick={handleClear}>
          <Icon name="close" size={18} />
          <span className="visually-hidden">Kosongkan pencarian</span>
        </button>
      )}
      <button type="submit" className="button button--primary search__submit">
        Cari
      </button>
    </form>
  );
}
