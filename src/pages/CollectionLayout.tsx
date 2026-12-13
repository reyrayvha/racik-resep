import { NavLink, Outlet } from 'react-router';
import { useCollection } from '../hooks/useCollection';

/** Layout bersarang untuk /koleksi. Sub-halaman (favorit, catatan) tampil di <Outlet />. */
export function CollectionLayout() {
  const { favorites, notes } = useCollection();

  return (
    <div className="container section">
      <header className="page-head">
        <h1 className="page-title">Koleksimu</h1>
        <p className="page-lead">
          Resep yang kamu simpan dan catatan setelah memasak. Semuanya tersimpan di browser ini.
        </p>
      </header>

      <nav className="subnav" aria-label="Bagian koleksi">
        <NavLink to="favorit" className="subnav__link">
          Favorit <span className="subnav__count">{favorites.length}</span>
        </NavLink>
        <NavLink to="catatan" className="subnav__link">
          Catatan <span className="subnav__count">{notes.length}</span>
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
}
