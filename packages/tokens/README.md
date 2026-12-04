# @kbiz-ui/tokens

한국 업무 화면용 디자인 토큰. 모든 값은 `--kb-*` CSS 변수로 제공됩니다.

```ts
import '@kbiz-ui/tokens/fonts.css';   // Pretendard (패키지에 포함, 외부 요청 없음)
import '@kbiz-ui/tokens/tokens.css';
```

## 브랜드 색 바꾸기

```css
:root {
  --kb-color-primary: #00704a;
  --kb-color-primary-hover: #005a3c;
  --kb-color-primary-active: #00452e;
  --kb-color-primary-subtle: #e6f4ee;
  --kb-color-focus: #00704a;
}
```

글자와 배경의 명도 대비는 4.5:1 이상을 유지하세요(KWCAG).

## 밀도

`data-density="compact"`를 화면이나 영역에 붙이면 입력·버튼·그리드 행 높이가 줄어듭니다.

```html
<main data-density="compact">…</main>
```

## JS에서 쓰기

```ts
import { vars } from '@kbiz-ui/tokens';
<div style={{ padding: vars.space.md, color: vars.color.textSecondary }} />
```
