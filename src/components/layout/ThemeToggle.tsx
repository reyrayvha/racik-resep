import { useTheme } from '../../hooks/useTheme';
import { Icon } from '../ui/Icon';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'gelap';

  return (
    <button
      type="button"
      className="icon-button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Pakai tema terang' : 'Pakai tema gelap'}
      title={isDark ? 'Pakai tema terang' : 'Pakai tema gelap'}
    >
      <Icon name={isDark ? 'sun' : 'moon'} />
    </button>
  );
}
