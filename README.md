# kbiz-ui (가칭)

**문서:** https://frontlab-kr.github.io/kbiz-ui/ · **예제 어드민 화면(대시보드·회원·주문·공지사항·공통코드 등 11종):** https://frontlab-kr.github.io/kbiz-ui/pages/

국내 SI·대기업 사내 업무 시스템(ERP, 그룹웨어, 어드민)을 React로 만들 때 쓰는 **한국 업무 화면 특화 디자인 시스템**입니다.

| 패키지 | 내용 | 상태 |
|---|---|---|
| `@kbiz-ui/tokens` | 색·간격·타이포·밀도 토큰(CSS 변수), Pretendard 폰트 포함 | 사용 가능 |
| `@kbiz-ui/react` | 기본 컴포넌트 (Button, Input, NumberInput, Select, Combobox, Checkbox, Radio, Switch, DatePicker, DateRangePicker, Tabs, Dialog, Toast, Tooltip, FormField 등) | 사용 가능 |
| `@kbiz-ui/grid` | 업무용 그리드 (TanStack Table 기반): 다단 헤더, 고정, 정렬, 행 상태 I/U/D, 편집, 합계, 가상 스크롤, 엑셀 입출력 | 사용 가능 |
| `@kbiz-ui/patterns` | PageHeader, SearchPanel(조회조건), ListDetail, MasterDetail | 사용 가능 |
| `@kbiz-ui/charts` | 막대·선·영역·혼합·원/도넛·스파크라인·게이지 (SVG 직접 구현, 의존성 없음) | 사용 가능 |
| `@kbiz-ui/icons` | Google Material Symbols 약 3,900개를 React SVG 컴포넌트로 (Apache-2.0, 외부 요청 없음) | 사용 가능 |

## 개발

```bash
corepack enable
pnpm install
pnpm build && pnpm test
pnpm docs         # 문서 사이트 http://localhost:5175
pnpm playground   # 예제 어드민 화면
```

라이선스: MIT (Pretendard 폰트는 SIL OFL 1.1)
