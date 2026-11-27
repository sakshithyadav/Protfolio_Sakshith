import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import Projects from './Projects.jsx';

const el = document.getElementById('projects-root');
if (el) createRoot(el).render(<Projects />);
