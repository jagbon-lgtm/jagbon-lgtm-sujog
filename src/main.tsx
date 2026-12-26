import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { ensureLocaleLoadedForPath } from './i18n';
import './index.css';

async function bootstrap() {
  await ensureLocaleLoadedForPath(window.location.pathname);

  const rootEl = document.getElementById('root')!;

  if (rootEl.firstElementChild) {
    hydrateRoot(
      rootEl,
      <StrictMode>
        <App />
      </StrictMode>
    );
  } else {
    createRoot(rootEl).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }
}

void bootstrap();
