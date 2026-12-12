import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Plausible is cookieless and ignores localhost, so no consent banner or dev noise.
const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN?.trim();
if (plausibleDomain) {
  const s = document.createElement('script');
  s.defer = true;
  s.dataset.domain = plausibleDomain;
  s.src = 'https://plausible.io/js/script.js'; // shortcut: hosted Plausible only, change src if self-hosting
  document.head.append(s);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
