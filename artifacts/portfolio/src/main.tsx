import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';

import './index.css';

const root = document.getElementById('root')!;

// Built pages already contain their HTML; the dev server starts empty.
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
