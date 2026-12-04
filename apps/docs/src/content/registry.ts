import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export type DocStatus = 'ready' | 'planned';

export interface DocEntry {
  slug: string;
  title: string;
  /** 검색·목록에 쓰는 한 줄 설명 */
  description: string;
  group: string;
  status: DocStatus;
  /** 검색어 보조(영문 이름 등) */
  keywords?: string;
  page?: LazyExoticComponent<ComponentType>;
}

const ready = (
  slug: string,
  title: string,
  group: string,
  description: string,
  load: () => Promise<{ default: ComponentType }>,
  keywords?: string,
): DocEntry => ({ slug, title, group, description, status: 'ready', page: lazy(load), keywords });

const planned = (slug: string, title: string, group: string, description: string, keywords?: string): DocEntry => ({
  slug,
  title,
  group,
  description,
  status: 'planned',
  keywords,
});

export const groups = ['시작하기', '기초', '버튼·입력', '선택', '날짜·시간', '데이터 표시', '피드백', '탐색', '오버레이', '그리드', '화면 패턴'] as const;

export const docs: DocEntry[] = [
  ready('introduction', '소개', '시작하기', '한국 업무 화면을 위한 디자인 시스템의 목표와 원칙', () => import('./guides/Introduction')),
  ready('installation', '설치', '시작하기', '패키지 설치와 CSS 불러오기', () => import('./guides/Installation'), 'install npm pnpm'),

  ready('tokens', '디자인 토큰', '기초', '색·간격·타이포·그림자를 CSS 변수로 제공', () => import('./guides/Tokens'), 'token css variable color'),
  ready('density', '밀도', '기초', '기본(32px)과 촘촘하게(28px) 크기 전환', () => import('./guides/Density'), 'density compact'),
  ready('theming', '테마·브랜드 색', '기초', 'CSS 변수만 바꿔 회사 브랜드 색 적용', () => import('./guides/Theming'), 'theme brand color'),
  ready('accessibility', '접근성', '기초', 'KWCAG 기준과 검사 방법', () => import('./guides/Accessibility'), 'a11y kwcag wcag'),

  ready('button', 'Button', '버튼·입력', '조회·저장·삭제 같은 화면 동작을 실행하는 버튼', () => import('./components/button/ButtonDoc'), '버튼'),
  ready('icon-button', 'IconButton', '버튼·입력', '아이콘만 있는 버튼', () => import('./components/icon-button/IconButtonDoc'), '아이콘 버튼'),
  ready('input', 'Input', '버튼·입력', '한 줄 텍스트 입력', () => import('./components/input/InputDoc'), '입력 텍스트'),
  ready('number-input', 'NumberInput', '버튼·입력', '콤마가 들어가는 숫자·금액 입력', () => import('./components/number-input/NumberInputDoc'), '숫자 금액 콤마'),
  ready('textarea', 'Textarea', '버튼·입력', '여러 줄 텍스트 입력', () => import('./components/textarea/TextareaDoc'), '여러 줄 비고'),
  ready('form-field', 'FormField', '버튼·입력', '라벨·필수 표시·오류 메시지', () => import('./components/form-field/FormFieldDoc'), '폼 라벨 필수 오류'),
  ready('select', 'Select', '선택', '목록에서 하나 고르기', () => import('./components/select/SelectDoc'), '셀렉트 선택'),
  ready('combobox', 'Combobox', '선택', '검색해서 고르는 선택 상자', () => import('./components/combobox/ComboboxDoc'), '콤보 검색'),
  ready('checkbox', 'Checkbox', '선택', '여러 개 선택', () => import('./components/checkbox/CheckboxDoc'), '체크박스'),
  ready('radio', 'Radio', '선택', '하나만 선택', () => import('./components/radio/RadioDoc'), '라디오'),
  ready('switch', 'Switch', '선택', '켜기·끄기', () => import('./components/switch/SwitchDoc'), '스위치 토글'),
  ready('date-picker', 'DatePicker', '날짜·시간', '한국어 날짜 선택 (YYYY.MM.DD)', () => import('./components/date-picker/DatePickerDoc'), '날짜 달력'),
  ready('date-range-picker', 'DateRangePicker', '날짜·시간', '기간 선택과 빠른 선택(오늘·1주·1개월·3개월)', () => import('./components/date-range-picker/DateRangePickerDoc'), '기간 날짜'),
  ready('tabs', 'Tabs', '탐색', '탭', () => import('./components/tabs/TabsDoc'), '탭'),
  ready('dialog', 'Dialog', '오버레이', '모달 대화상자', () => import('./components/dialog/DialogDoc'), '모달 팝업'),
  ready('toast', 'Toast', '피드백', '처리 결과 알림', () => import('./components/toast/ToastDoc'), '알림 토스트'),
  ready('tooltip', 'Tooltip', '오버레이', '도움말 말풍선', () => import('./components/tooltip/TooltipDoc'), '툴팁'),

  // @register — 새 컴포넌트 문서는 이 줄 위에 추가된다(scripts/kb-register).

  ready('data-grid', 'DataGrid', '그리드', '다단 헤더·고정 컬럼·행 상태(I/U/D)·합계·가상 스크롤·엑셀', () => import('./components/data-grid/DataGridDoc'), '그리드 테이블 table'),

  ready('page-header', 'PageHeader', '화면 패턴', '화면 제목·브레드크럼·화면 버튼 영역', () => import('./components/page-header/PageHeaderDoc'), '페이지 헤더'),
  ready('search-panel', 'SearchPanel', '화면 패턴', '조회조건 영역 (Enter로 조회, 접기·펼치기)', () => import('./components/search-panel/SearchPanelDoc'), '조회조건 검색'),
  ready('list-detail', 'ListDetail', '화면 패턴', '목록 그리드 + 상세 폼', () => import('./components/list-detail/ListDetailDoc'), '목록 상세'),
  ready('master-detail', 'MasterDetail', '화면 패턴', '마스터 그리드 + 디테일 그리드', () => import('./components/master-detail/MasterDetailDoc'), '마스터 디테일'),
];

export function findDoc(slug: string | undefined): DocEntry | undefined {
  return docs.find((d) => d.slug === slug);
}

export const readyCount = docs.filter((d) => d.status === 'ready' && d.group !== '시작하기' && d.group !== '기초').length;
export const componentCount = docs.filter((d) => d.group !== '시작하기' && d.group !== '기초').length;
