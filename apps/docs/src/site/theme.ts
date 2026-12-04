/**
 * 문서 사이트의 테마 설정(브랜드 색·밀도).
 * 디자인 시스템의 "CSS 변수만 바꾸면 브랜드 색이 바뀐다"를 직접 보여 주기 위한 것이다.
 * 모든 프리셋은 흰 글자와 4.5:1 이상 대비를 지킨다(theme.test.ts).
 */

export interface BrandPreset {
  id: string;
  name: string;
  primary: string;
  hover: string;
  active: string;
  subtle: string;
}

export const brandPresets: BrandPreset[] = [
  { id: 'blue', name: '파랑 (기본)', primary: '#2459e0', hover: '#1c47b8', active: '#173a94', subtle: '#eff4ff' },
  { id: 'navy', name: '남색', primary: '#2b3a67', hover: '#223055', active: '#1a2543', subtle: '#eceef5' },
  { id: 'green', name: '초록', primary: '#0b7a4b', hover: '#09663f', active: '#075233', subtle: '#e7f5ee' },
  { id: 'teal', name: '청록', primary: '#0b7285', hover: '#095f6e', active: '#074c58', subtle: '#e6f4f6' },
  { id: 'purple', name: '보라', primary: '#6741d9', hover: '#5634b8', active: '#452a94', subtle: '#f1edfc' },
];

export type DensityMode = 'default' | 'compact';

export interface ThemeState {
  brand: string;
  density: DensityMode;
}

const STORAGE_KEY = 'kb-docs-theme';

export function loadTheme(): ThemeState {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<ThemeState> | null;
    return {
      brand: brandPresets.some((p) => p.id === saved?.brand) ? saved!.brand! : 'blue',
      density: saved?.density === 'compact' ? 'compact' : 'default',
    };
  } catch {
    return { brand: 'blue', density: 'default' };
  }
}

export function applyTheme(state: ThemeState): void {
  const preset = brandPresets.find((p) => p.id === state.brand) ?? brandPresets[0]!;
  const root = document.documentElement;
  root.style.setProperty('--kb-color-primary', preset.primary);
  root.style.setProperty('--kb-color-primary-hover', preset.hover);
  root.style.setProperty('--kb-color-primary-active', preset.active);
  root.style.setProperty('--kb-color-primary-subtle', preset.subtle);
  root.style.setProperty('--kb-color-focus', preset.primary);
  root.style.setProperty('--kb-color-text-link', preset.primary);
  root.dataset.density = state.density;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/** 현재 프리셋을 CSS로 옮겨 적은 예. 테마 문서에서 보여 준다. */
export function presetToCss(preset: BrandPreset): string {
  return `:root {
  --kb-color-primary: ${preset.primary};
  --kb-color-primary-hover: ${preset.hover};
  --kb-color-primary-active: ${preset.active};
  --kb-color-primary-subtle: ${preset.subtle};
  --kb-color-focus: ${preset.primary};
  --kb-color-text-link: ${preset.primary};
}`;
}
