import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import Contact from './Contact.jsx';

const el = document.getElementById('contact-root');
if (el) createRoot(el).render(<Contact />);