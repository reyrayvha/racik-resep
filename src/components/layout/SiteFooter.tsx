import { Link } from 'react-router';
import { PROFILE } from '../../config/profile';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          Dibuat oleh <Link to="/tentang">{PROFILE.name}</Link> untuk {PROFILE.assignment}{' '}
          {PROFILE.course}.
        </p>
        <p>
          Data resep dari{' '}
          <a href="https://dummyjson.com/docs/recipes" target="_blank" rel="noreferrer">
            DummyJSON
          </a>
          . Favorit dan catatan hanya tersimpan di browser ini.
        </p>
      </div>
    </footer>
  );
}
