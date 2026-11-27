import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import Footer from './Footer.jsx';

const el = document.getElementById('footer-root');
if (el) createRoot(el).render(<Footer />);