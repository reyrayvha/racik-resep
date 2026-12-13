import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useCollection } from '../../hooks/useCollection';
import { Icon } from '../ui/Icon';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/resep', label: 'Resep', end: false },
  { to: '/koleksi', label: 'Koleksi', end: false },
  { to: '/tentang', label: 'Tentang', end: false },
];

export function SiteHeader() {
  // Local state: menu navigasi di layar kecil.
  const [menuOpen, setMenuOpen] = useState(false);
  const { favorites } = useCollection();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand__name">Racik</span>
        </Link>

        <button
          type="button"
          className="icon-button menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="menu-utama"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
          <span className="visually-hidden">{menuOpen ? 'Tutup menu' : 'Buka menu'}</span>
        </button>

        <nav
          id="menu-utama"
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Menu utama"
        >
          <ul className="site-nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className="site-nav__link" onClick={closeMenu}>
                  {item.label}
                  {item.to === '/koleksi' && favorites.length > 0 && (
                    <span className="badge">
                      {favorites.length}
                      <span className="visually-hidden"> resep favorit</span>
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
