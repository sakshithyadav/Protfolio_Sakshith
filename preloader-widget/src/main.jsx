import './polyfill.js';
import { createRoot } from 'react-dom/client';
import './index.css';
import Preloader from './Preloader.jsx';

// Mount into the static dark gate that ships in the HTML (covers first paint),
// then remove it entirely once the exit animation finishes.
const gate = document.getElementById('preloader-gate');
if (gate) {
  const root = createRoot(gate);
  root.render(
    <Preloader
      onDone={() => {
        root.unmount();
        gate.remove();
      }}
    />
  );
}
