import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LanguageProvider } from './contexts/LanguageContext.tsx';
import { startBackgroundImageWarmup } from './utils/imagePreloader.ts';
import './index.css';

startBackgroundImageWarmup();

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener(
    'load',
    () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Ignore registration issues in unsupported or restricted environments
      });
    },
    { once: true }
  );
}

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <App />
  </LanguageProvider>
);
