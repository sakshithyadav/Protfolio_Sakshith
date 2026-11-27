import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import LeetCode from './LeetCode.jsx';

const el = document.getElementById('leetcode-root');
if (el) createRoot(el).render(<LeetCode />);
