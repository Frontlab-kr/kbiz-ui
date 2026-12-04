/**
 * 디자인 토큰 정의.
 *
 * - 모든 값은 CSS 변수(`--kb-*`)로 출력된다. 회사 브랜드 색은 CSS에서 변수만 덮어쓰면 된다.
 * - `palette`는 원시 색, `color`는 의미 색이다. 컴포넌트는 의미 색만 참조한다.
 * - 밀도(`density`)별 크기는 `[data-density="compact"]` 아래에서 바뀐다.
 */

/** 원시 색상표. 컴포넌트에서 직접 쓰지 않는다. */
export const palette = {
  white: '#ffffff',
  gray50: '#f7f8fa',
  gray100: '#f0f2f5',
  gray200: '#e3e6eb',
  gray300: '#cdd2da',
  gray400: '#9aa1ad',
  gray500: '#6b7280',
  gray600: '#4b5563',
  gray700: '#374151',
  gray800: '#1f2937',
  gray900: '#111827',
  blue50: '#eef4ff',
  blue100: '#dbe7fe',
  blue600: '#1d5bd6',
  blue700: '#1749b0',
  blue800: '#133b8e',
  red50: '#fdecea',
  red600: '#c42b1c',
  red700: '#a32317',
  red800: '#821b12',
  green50: '#e8f5ec',
  green700: '#1b7a3a',
  orange50: '#fff4e5',
  orange700: '#9a5200',
} as const;

const p = palette;

/** 의미 색. 브랜드 교체 시 primary 계열만 덮어쓰면 된다. */
export const color = {
  primary: p.blue600,
  primaryHover: p.blue700,
  primaryActive: p.blue800,
  primarySubtle: p.blue50,
  onPrimary: p.white,

  danger: p.red600,
  dangerHover: p.red700,
  dangerActive: p.red800,
  dangerSubtle: p.red50,
  onDanger: p.white,

  text: p.gray900,
  textSecondary: p.gray600,
  textPlaceholder: p.gray500,
  textDisabled: p.gray400,
  textLink: p.blue600,

  bg: p.white,
  bgSubtle: p.gray50,
  bgMuted: p.gray100,
  bgHover: p.gray100,
  bgDisabled: p.gray100,

  border: p.gray300,
  borderStrong: p.gray400,
  borderSubtle: p.gray200,

  focus: p.blue600,

  success: p.green700,
  warning: p.orange700,
  error: p.red600,
} as const;

/**
 * 그리드 행 상태 색 (SI 저장 방식의 I/U/D 플래그).
 * text는 bg 위에서 4.5:1 이상 대비를 유지해야 한다.
 */
export const status = {
  newText: p.green700,
  newBg: p.green50,
  updateText: p.blue700,
  updateBg: p.blue50,
  deleteText: p.red700,
  deleteBg: p.red50,
  errorText: p.red700,
  errorBg: p.red50,
  warningText: p.orange700,
  warningBg: p.orange50,
} as const;

export const space = {
  '0': '0',
  '2xs': '2px',
  xs: '4px',
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  '3xl': '24px',
  '4xl': '32px',
} as const;

export const font = {
  sans: '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Malgun Gothic", "맑은 고딕", sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "D2Coding", monospace',
} as const;

export const fontSize = {
  xs: '11px',
  sm: '12px',
  md: '13px',
  lg: '14px',
  xl: '16px',
  '2xl': '18px',
  '3xl': '20px',
  '4xl': '24px',
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const lineHeight = {
  tight: '1.3',
  normal: '1.5',
} as const;

export const radius = {
  sm: '2px',
  md: '4px',
  lg: '6px',
  full: '9999px',
} as const;

export const borderWidth = {
  default: '1px',
  focus: '2px',
} as const;

export const shadow = {
  sm: '0 1px 2px rgb(17 24 39 / 0.08)',
  md: '0 4px 12px rgb(17 24 39 / 0.12)',
  lg: '0 12px 32px rgb(17 24 39 / 0.18)',
} as const;

/** 쌓임 순서. 드롭다운·달력은 대화상자 안에서도 열리므로 modal보다 위에 둔다. */
export const zIndex = {
  sticky: '1050',
  modal: '1100',
  dropdown: '1150',
  toast: '1200',
  tooltip: '1300',
} as const;

export const duration = {
  fast: '100ms',
  normal: '200ms',
} as const;

/** 밀도별 크기. `default`는 :root, `compact`는 [data-density="compact"]에 출력된다. */
export const density = {
  default: {
    controlHeight: '32px',
    controlHeightSm: '24px',
    controlHeightLg: '36px',
    controlPaddingX: '10px',
    controlFontSize: '13px',
    gridRowHeight: '32px',
    gridHeaderHeight: '34px',
    gap: '8px',
  },
  compact: {
    controlHeight: '28px',
    controlHeightSm: '22px',
    controlHeightLg: '32px',
    controlPaddingX: '8px',
    controlFontSize: '12px',
    gridRowHeight: '26px',
    gridHeaderHeight: '28px',
    gap: '6px',
  },
} as const;

export type Density = keyof typeof density;

/** 밀도와 무관한 토큰 그룹. 키가 CSS 변수 이름의 앞부분이 된다. */
export const tokens = {
  color,
  status,
  space,
  font,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  borderWidth,
  shadow,
  zIndex,
  duration,
} as const;
