import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import Space from './Space.jsx';

const el = document.getElementById('space-root');
if (el) createRoot(el).render(<Space />);