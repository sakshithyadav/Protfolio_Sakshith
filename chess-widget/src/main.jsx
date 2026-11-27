import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import ChessPuzzle from './ChessPuzzle.jsx';

export function mountChessPuzzle(el) {
  createRoot(el).render(<ChessPuzzle />);
}

// Self-mount into the vanilla page's placeholder
const el = document.getElementById('chess-puzzle-root');
if (el) mountChessPuzzle(el);
