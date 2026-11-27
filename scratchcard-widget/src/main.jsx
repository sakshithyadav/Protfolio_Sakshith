import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import ScratchCard from './ScratchCard.jsx';

const el = document.getElementById('scratchcard-root');
if (el) createRoot(el).render(<ScratchCard />);
