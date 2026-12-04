# 한국 업무 화면 디자인 시스템 (가칭)

## 프로젝트 목적

국내 대기업·SI의 사내 업무 시스템(ERP, 그룹웨어, 어드민)을 React로 만들 때 쓰는 **한국 업무 화면 특화 디자인 시스템**을 만든다.

- 포지션: Ant Design·PrimeReact 같은 범용 라이브러리가 아니라, 한국 SI 화면 관습(조회조건 + 그리드 + 목록-상세)에 바로 맞는 시스템
- 대체 대상: 웹스퀘어·넥사크로 기반 화면을 React로 옮기는 프로젝트
- 사용자: SI·대기업 내부 프론트엔드 개발자와 디자이너
- 범위를 작게 유지하고 유지보수 부담을 최소화한다.

## 라이선스

- 이 저장소의 코드는 MIT다. MIT로 공개할 수 없는 코드는 이 저장소에 넣지 않는다.
- 패키지는 코어와 확장으로 나눌 수 있게 설계한다.

## 기술 스택 (기본값, 시작 전에 확정)

- React 18 이상 + TypeScript (strict)
- pnpm 워크스페이스 모노레포
- 접근성 기반: Radix UI primitives (headless)
- 스타일: CSS 변수 기반 디자인 토큰 + CSS Modules. 사용하는 쪽에 Tailwind 같은 의존성을 강요하지 않는다.
- 그리드: TanStack Table(헤드리스) 위에 한국식 기능을 얹는다. 그리드를 처음부터 새로 만들지 않는다.
- 엑셀 입출력: 자체 구현 (브라우저 내장 CompressionStream으로 xlsx 읽기·쓰기, 외부 의존성 없음)
- 폰트: Pretendard (기본), 시스템 폰트 폴백
- 문서·데모: 자체 문서 사이트 (`apps/docs`, Vite + React Router). PrimeReact 문서처럼 미리보기+코드, 사용법, 예제, 접근성, API 표 구성
- 테스트: Vitest + Testing Library, 접근성 검사는 axe
- 빌드: Vite 라이브러리 모드 또는 tsup (ESM + CJS + 타입 선언)

### 패키지 구조 (안)

```
packages/
  tokens/      # 색상·간격·타이포·크기(밀도) 토큰, CSS 변수 출력
  react/       # 기본 컴포넌트
  grid/        # 업무용 그리드 (TanStack Table 래퍼)
  patterns/    # 조회조건 영역, 목록-상세 등 화면 패턴
  charts/      # 차트 (SVG 직접 구현, 외부 의존성 없음)
  icons/       # 아이콘 (Material Symbols → SVG 컴포넌트, 빌드 때 생성)
apps/
  docs/        # 문서 사이트 (GitHub Pages)
  playground/  # 예제 업무 화면 (실제 SI 화면처럼)
```

## 디자인 원칙

1. **고밀도**: 화면 하나에 정보를 많이 담는다. 기본 크기는 범용 라이브러리보다 촘촘하게(예: 입력 높이 28~32px). `compact`/`default` 밀도 옵션을 둔다.
2. **키보드 우선**: 업무 사용자는 마우스 없이 입력한다. Tab 순서, Enter로 조회, 그리드 셀 키보드 이동·편집을 기본으로 지원한다.
3. **한글 타이포**: `word-break: keep-all`, 한글에 맞는 행간, 숫자는 tabular-nums, 금액은 우측 정렬.
4. **한국 표기 관습**: 날짜 `YYYY.MM.DD` 또는 `YYYY-MM-DD`(설정 가능), 원화 콤마 표기, 요일·오전/오후 한국어.
5. **접근성**: KWCAG(한국형 웹 콘텐츠 접근성 지침) 기준을 충족한다. 공공·대기업 납품 요건이다.
6. **납품 환경 고려**: 망분리 환경에서 외부 CDN 없이 동작해야 한다(폰트·아이콘 번들 포함, 런타임 외부 요청 금지).

## 1단계 범위 (MVP)

목표: **"조회조건 + 그리드 + 목록-상세" 업무 화면 1개를 이 시스템만으로 완성**할 수 있게 한다.

### 디자인 토큰
- 색상(브랜드 색 교체 가능), 상태 색(신규·수정·삭제·오류), 간격, 타이포, 밀도별 크기, 테두리, 그림자
- 테마 교체: CSS 변수만 바꾸면 회사 브랜드 색을 적용할 수 있게 한다

### 기본 컴포넌트
- Button, IconButton
- Input, NumberInput(콤마 금액), Textarea
- Select, Combobox(검색형)
- Checkbox, Radio, Switch
- DatePicker, DateRangePicker (한국어 로케일, 기간 빠른 선택: 오늘/1주/1개월/3개월)
- Tabs, Modal/Dialog, Toast, Tooltip
- FormField (라벨·필수 표시·오류 메시지)

### 업무용 그리드 (`packages/grid`)
- 다단 헤더, 컬럼 고정(좌/우), 컬럼 너비 조절, 정렬
- 행 체크박스 선택
- 행 상태 표시: 신규(I)/수정(U)/삭제(D) 플래그와 변경 행만 추출하는 API (SI 저장 방식)
- 행 추가·삭제, 셀 편집(텍스트·숫자·셀렉트·날짜)
- 합계 행(footer)
- 가상 스크롤 (수만 행)
- 엑셀 다운로드, 엑셀 업로드
- 셀 병합은 2단계로 미룬다

### 화면 패턴 (`packages/patterns`)
- **SearchPanel (조회조건 영역)**: 그리드형 라벨-입력 배치, 조회/초기화 버튼, Enter로 조회, 접기/펼치기
- **ListDetail**: 목록 그리드 + 상세 폼
- **MasterDetail**: 상단 마스터 그리드 + 하단 디테일 그리드
- **PageHeader**: 화면 제목, 브레드크럼, 화면 버튼 영역(저장·삭제·엑셀 등)

### 예제 화면 (`apps/playground`)
- "거래처 관리" 화면 하나를 실제 SI 화면처럼 만들어 위 기능을 모두 보여 준다.

## 2단계 이후 (지금은 만들지 않음)

- 조직도·사용자 선택 팝업, 결재선 지정
- 공통코드 콤보·코드 조회 팝업 (API 연동 인터페이스만 정의)
- MDI 멀티탭 레이아웃
- 그리드 셀 병합, 트리 그리드
- 다국어(i18n)
- 사업자등록번호·법인등록번호·전화번호 입력, 금액 한글 표시 (1단계에서 제외, 2026-12-04)
- Figma UI 킷
- 업무 화면 템플릿 팩

## 작업 규칙

- 컴포넌트마다 문서 페이지(예제·접근성·API), 단위 테스트, 접근성 검사를 함께 만든다.
- 문서 예제는 `apps/docs/src/content/components/<이름>/examples/*.tsx`에 두고 `?raw`로 코드를 보여 준다(미리보기와 코드가 항상 같다). API 표는 타입·JSDoc에서 자동 생성되므로 props에 한국어 JSDoc을 단다.
- 새 문서는 `apps/docs/src/content/registry.ts`에 등록한다(예정 항목은 `planned`).
- 공개 API(props 이름)는 Ant Design과 비슷하게 맞춰 옮겨 오기 쉽게 하되, 한국 업무 관습이 다르면 그쪽을 따른다.
- 외부 의존성은 꼭 필요한 것만 추가하고, 추가할 때 라이선스(MIT/Apache 등 상업 사용 가능 여부)를 확인한다.
- 문서와 주석, 문서 사이트 설명은 한국어로 쓴다.
- 범위가 커질 것 같으면 만들기 전에 먼저 물어본다.

## 확정·임시 결정 (2026-12-04)

| 항목 | 결정 | 상태 |
|---|---|---|
| 프로젝트 이름·npm 스코프 | `kbiz-ui` / `@kbiz-ui/*` | **임시** — 확정 시 일괄 교체 (`kbiz-ui`, `@kbiz-ui`, CSS 접두사 `kb-`는 별도 판단) |
| 스타일 방식 | CSS 변수 토큰 + CSS Modules, 클래스 이름은 `kb-<컴포넌트>-<부분>`으로 고정(해시 없음) | 기본안 채택 |
| 그리드 기반 | TanStack Table | 기본안 채택 |
| 지원 브라우저 | 최신 Chrome·Edge·Safari·Firefox (Vite 기본 baseline-widely-available) | 기본안 채택 |
| TypeScript | 6.x — 7은 react-docgen-typescript(문서 API 표 생성)가 못 읽음 | 확정 |
| 문서 | Storybook 대신 자체 문서 사이트 (2026-12-04 변경) | 확정 |
| 엑셀 입출력 | SheetJS 대신 자체 xlsx 읽기·쓰기(`packages/grid/src/excel`). npm의 SheetJS는 옛 버전(알려진 취약점)이고 최신판은 npm 밖에서 배포돼 망분리·공급망 관리가 어렵다 | 기본안 변경 |
| 컴포넌트 기반 | `radix-ui` 통합 패키지(MIT). Combobox는 WAI-ARIA 패턴 직접 구현 | 채택 |
| 의존성 설치 | pnpm 최소 공개 기간 정책을 지킨다(예외 목록을 추가하지 않는다) | 확정 |
| 쌓임 순서(z-index) | sticky 1050 < modal 1100 < dropdown 1150 < toast 1200 < tooltip 1300. 대화상자 안 팝업이 가려지지 않게 dropdown을 modal 위에 둔다 | 확정 |
| 차트 | `@kbiz-ui/charts` 무료 공개, SVG 직접 구현(의존성 0, 망분리). 키보드 탐색·aria-live 안내·표로 보기 기본 제공. 계열 색 토큰 `--kb-chart-series1~8`(흰 바탕 3:1 이상) (2026-12-04) | 확정 |
| 아이콘 | `@kbiz-ui/icons`: Google Material Symbols(Outlined, 굵기 400, Apache-2.0)를 `@material-symbols/svg-400`에서 생성한 SVG 컴포넌트(트리 셰이킹, 폰트·CDN 없음). `src/generated/`는 커밋하지 않고 build·test·dev 때 생성. 채운 모양은 `…Fill` (2026-12-04) | 확정 |
| 디자인 방향 | 토스(TDS) 계열 느낌으로 변경 (2026-12-04): 본문 14px, 그림자 없이 면 색으로 구역 구분(회색 바탕 #f2f4f6 + 흰 면, 모서리 12~16px), 제목 굵게(700~800), 기본 버튼은 테두리 없는 회색 면, 주 색 #1b64da(흰 글자 5.4:1). 원본 브랜드·자산은 따라 하지 않는다 | 확정 |
| 접근성 검사 | axe 전체 규칙, **색대비 포함**. jsdom은 색대비를 못 보므로 토큰 테스트(색 조합 4.5:1)와 문서 사이트를 실제 브라우저에서 axe로 검사 | 확정 |

## 개발 명령

- pnpm은 corepack으로 쓴다: `corepack enable` 후 `pnpm …` (또는 `corepack pnpm …`)
- `pnpm build` 패키지 빌드 · `pnpm test` 테스트 · `pnpm typecheck` 타입 검사
- `pnpm docs` 문서 사이트(5175) · `pnpm playground` 예제 화면
- 문서 배포: `pnpm build-docs` 후 `apps/docs/dist`를 `gh-pages` 브랜치에 올린다 → https://frontlab-kr.github.io/kbiz-ui/ (예제 화면은 `/pages/`)
- 토큰은 `packages/tokens/src/tokens.ts`에서 고치고 빌드하면 `dist/tokens.css`가 생성된다
