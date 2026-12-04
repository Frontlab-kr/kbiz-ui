import '@kbiz-ui/tokens/fonts.css';
import '@kbiz-ui/tokens/tokens.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applyTheme, loadTheme } from './site/theme';
import './site.css';

const theme = loadTheme();
applyTheme(theme);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App initialTheme={theme} />
  </StrictMode>,
);
