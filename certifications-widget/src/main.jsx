import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import Certifications from './Certifications.jsx';

const el = document.getElementById('certifications-root');
if (el) createRoot(el).render(<Certifications />);