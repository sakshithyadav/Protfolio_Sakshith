import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import Experience from './Experience.jsx';

const el = document.getElementById('experience-root');
if (el) createRoot(el).render(<Experience />);
