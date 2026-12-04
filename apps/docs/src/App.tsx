import { ToastProvider } from '@kbiz-ui/react';
import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { Home } from './pages/Home';
import { DocLayout } from './site/DocLayout';
import { loadTheme, type ThemeState } from './site/theme';

export function App({ initialTheme = loadTheme() }: { initialTheme?: ThemeState }) {
  const [theme, setTheme] = useState(initialTheme);
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    // 문서 예제마다 ToastProvider가 있어도 알림 영역은 하나만 생긴다.
    <ToastProvider>
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<Home theme={theme} onThemeChange={setTheme} />} />
        <Route path="/docs" element={<Navigate to="/docs/introduction" replace />} />
        <Route path="/docs/:slug" element={<DocLayout theme={theme} onThemeChange={setTheme} />} />
        <Route path="*" element={<DocLayout theme={theme} onThemeChange={setTheme} />} />
      </Routes>
    </BrowserRouter>
    </ToastProvider>
  );
}
