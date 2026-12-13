import { createBrowserRouter, Navigate } from 'react-router';
import { RootLayout } from './components/layout/RootLayout';
import { AboutPage } from './pages/AboutPage';
import { CollectionLayout } from './pages/CollectionLayout';
import { FavoritesPage } from './pages/FavoritesPage';
import { HomePage } from './pages/HomePage';
import { NotesPage } from './pages/NotesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RecipeDetailPage } from './pages/RecipeDetailPage';
import { RecipesPage } from './pages/RecipesPage';
import { RouteErrorPage } from './pages/RouteErrorPage';

/**
 * Peta route aplikasi.
 *
 * /                      RootLayout (header, footer, <Outlet />)
 * ├─ (index)             Beranda
 * ├─ resep               Daftar resep (q, kategori, kesulitan, waktu, sort, page di URL)
 * │  └─ :id              Detail resep (dynamic route)
 * ├─ koleksi             CollectionLayout (nested layout dengan tab)
 * │  ├─ (index)          diarahkan ke favorit
 * │  ├─ favorit
 * │  └─ catatan
 * ├─ tentang
 * └─ *                   404
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'resep',
        children: [
          { index: true, element: <RecipesPage /> },
          { path: ':id', element: <RecipeDetailPage /> },
        ],
      },
      {
        path: 'koleksi',
        element: <CollectionLayout />,
        children: [
          { index: true, element: <Navigate to="favorit" replace /> },
          { path: 'favorit', element: <FavoritesPage /> },
          { path: 'catatan', element: <NotesPage /> },
        ],
      },
      { path: 'tentang', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
