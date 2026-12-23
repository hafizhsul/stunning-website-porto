import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
// Reduced motion omits decorative elements present in the static markup.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (root.hasChildNodes() && !reducedMotion) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
