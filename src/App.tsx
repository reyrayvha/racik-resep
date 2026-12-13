import { RouterProvider } from 'react-router';
import { CollectionProvider } from './context/CollectionProvider';
import { ThemeProvider } from './context/ThemeProvider';
import { router } from './router';

export default function App() {
  return (
    <ThemeProvider>
      <CollectionProvider>
        <RouterProvider router={router} />
      </CollectionProvider>
    </ThemeProvider>
  );
}
