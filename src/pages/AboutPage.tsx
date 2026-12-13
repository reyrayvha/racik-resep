import { PROFILE } from '../config/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const FEATURES = [
  ['Routing', 'React Router dengan nested route, dynamic route /resep/:id, dan halaman 404.'],
  ['Server state', 'Custom hook useFetch dengan AbortController, loading, error, dan coba lagi.'],
  ['URL state', 'Kata kunci, kategori, urutan, dan halaman tersimpan di query string.'],
  ['Global state', 'Context API untuk tema, resep favorit, dan catatan masak di localStorage.'],
  ['Form state', 'Form catatan masak dengan controlled components dan validasi per kolom.'],
];

export function AboutPage() {
  useDocumentTitle('Tentang');

  return (
    <div className="container section about">
      <header className="page-head">
        <h1 className="page-title">Tentang Racik</h1>
        <p className="page-lead">
          Racik adalah buku resep digital yang dibuat untuk {PROFILE.assignment} mata kuliah{' '}
          {PROFILE.course}. Materinya meliputi React Routing, State Management, Data Fetching, dan
          Application Architecture.
        </p>
      </header>

      <div className="about__grid">
        <section className="panel" aria-labelledby="judul-identitas">
          <h2 id="judul-identitas" className="section-title">
            Identitas
          </h2>
          <dl className="identity">
            <div>
              <dt>Nama</dt>
              <dd>{PROFILE.name}</dd>
            </div>
            <div>
              <dt>NIM</dt>
              <dd>{PROFILE.nim}</dd>
            </div>
            <div>
              <dt>Kampus</dt>
              <dd>
                {PROFILE.campus}, {PROFILE.semester}
              </dd>
            </div>
          </dl>
          <div className="about__links">
            <a className="button button--primary" href={PROFILE.portfolioUrl} target="_blank" rel="noreferrer">
              Buka portfolio
            </a>
            <a className="button button--quiet" href={PROFILE.repoUrl} target="_blank" rel="noreferrer">
              Lihat kode di GitHub
            </a>
          </div>
        </section>

        <section className="panel" aria-labelledby="judul-materi">
          <h2 id="judul-materi" className="section-title">
            Yang diterapkan
          </h2>
          <dl className="feature-list">
            {FEATURES.map(([term, description]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
