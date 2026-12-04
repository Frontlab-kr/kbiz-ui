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
  gray25: '#fcfcfd',
  gray50: '#f9fafb',
  gray100: '#f2f4f7',
  gray150: '#eceef2',
  gray200: '#e4e7ec',
  gray300: '#d0d5dd',
  gray400: '#98a2b3',
  gray500: '#667085',
  gray600: '#475467',
  gray700: '#344054',
  gray800: '#1d2939',
  gray900: '#101828',
  blue25: '#f5f8ff',
  blue50: '#eff4ff',
  blue100: '#d1e0ff',
  blue600: '#2459e0',
  blue700: '#1c47b8',
  blue800: '#173a94',
  red50: '#fef3f2',
  red100: '#fee4e2',
  red600: '#d12c1f',
  red700: '#b42318',
  red800: '#912018',
  green50: '#ecfdf3',
  green700: '#067647',
  orange50: '#fffaeb',
  orange700: '#b54708',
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
  /** 화면 바탕. 흰 카드(bg)를 올려 구역을 나눈다. */
  bgPage: p.gray100,
  bgSubtle: p.gray50,
  bgMuted: p.gray150,
  bgHover: p.gray50,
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

/**
 * 차트 계열 색. 흰 바탕 위 3:1 이상(WCAG 1.4.11 그래픽 대비)이고 순서대로 쓰면 이웃 색끼리 구분이 쉽다.
 * 색만으로 구분하지 않도록 차트는 범례·툴팁·표로 보기에 이름을 함께 보여 준다.
 */
export const chart = {
  series1: '#2459e0',
  series2: '#0e9384',
  series3: '#dc6803',
  series4: '#7a5af8',
  series5: '#e31b54',
  series6: '#0086c9',
  series7: '#a15c07',
  series8: '#c11574',
  grid: p.gray150,
  axis: p.gray300,
  label: p.gray600,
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
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  full: '9999px',
} as const;

export const borderWidth = {
  default: '1px',
  focus: '2px',
} as const;

/** 그림자는 여러 겹으로 옅게 준다. xs는 버튼·입력, sm은 카드, md는 펼친 목록·메뉴, lg는 대화상자. */
export const shadow = {
  xs: '0 1px 2px rgb(16 24 40 / 0.05)',
  sm: '0 1px 3px rgb(16 24 40 / 0.07), 0 1px 2px rgb(16 24 40 / 0.04)',
  md: '0 8px 16px -4px rgb(16 24 40 / 0.10), 0 3px 6px -2px rgb(16 24 40 / 0.05)',
  lg: '0 20px 32px -8px rgb(16 24 40 / 0.16), 0 6px 12px -4px rgb(16 24 40 / 0.06)',
  /** 포커스 링 바깥의 옅은 번짐(포커스 표시는 2px 테두리가 맡고 이것은 보조) */
  focusRing: '0 0 0 3px rgb(36 89 224 / 0.16)',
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
  chart,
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
