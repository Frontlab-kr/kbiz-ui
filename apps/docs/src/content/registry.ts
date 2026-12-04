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

export const groups = ['시작하기', '기초', '기본 컴포넌트', '한국 특화 입력', '그리드', '화면 패턴'] as const;

export const docs: DocEntry[] = [
  ready('introduction', '소개', '시작하기', '한국 업무 화면을 위한 디자인 시스템의 목표와 원칙', () => import('./guides/Introduction')),
  ready('installation', '설치', '시작하기', '패키지 설치와 CSS 불러오기', () => import('./guides/Installation'), 'install npm pnpm'),

  ready('tokens', '디자인 토큰', '기초', '색·간격·타이포·그림자를 CSS 변수로 제공', () => import('./guides/Tokens'), 'token css variable color'),
  ready('density', '밀도', '기초', '기본(32px)과 촘촘하게(28px) 크기 전환', () => import('./guides/Density'), 'density compact'),
  ready('theming', '테마·브랜드 색', '기초', 'CSS 변수만 바꿔 회사 브랜드 색 적용', () => import('./guides/Theming'), 'theme brand color'),
  ready('accessibility', '접근성', '기초', 'KWCAG 기준과 검사 방법', () => import('./guides/Accessibility'), 'a11y kwcag wcag'),

  ready('button', 'Button', '기본 컴포넌트', '조회·저장·삭제 같은 화면 동작을 실행하는 버튼', () => import('./components/button/ButtonDoc'), '버튼'),
  planned('icon-button', 'IconButton', '기본 컴포넌트', '아이콘만 있는 버튼', '아이콘 버튼'),
  planned('input', 'Input', '기본 컴포넌트', '한 줄 텍스트 입력', '입력'),
  planned('number-input', 'NumberInput', '기본 컴포넌트', '콤마가 들어가는 숫자·금액 입력', '숫자 금액'),
  planned('textarea', 'Textarea', '기본 컴포넌트', '여러 줄 텍스트 입력', '여러 줄'),
  planned('select', 'Select', '기본 컴포넌트', '목록에서 하나 고르기', '셀렉트 선택'),
  planned('combobox', 'Combobox', '기본 컴포넌트', '검색해서 고르는 선택 상자', '콤보 검색'),
  planned('checkbox', 'Checkbox', '기본 컴포넌트', '여러 개 선택', '체크박스'),
  planned('radio', 'Radio', '기본 컴포넌트', '하나만 선택', '라디오'),
  planned('switch', 'Switch', '기본 컴포넌트', '켜기·끄기', '스위치 토글'),
  planned('date-picker', 'DatePicker', '기본 컴포넌트', '한국어 날짜 선택 (YYYY.MM.DD)', '날짜 달력'),
  planned('date-range-picker', 'DateRangePicker', '기본 컴포넌트', '기간 선택과 빠른 선택(오늘·1주·1개월·3개월)', '기간 날짜'),
  planned('tabs', 'Tabs', '기본 컴포넌트', '탭', '탭'),
  planned('dialog', 'Dialog', '기본 컴포넌트', '모달 대화상자', '모달 팝업'),
  planned('toast', 'Toast', '기본 컴포넌트', '처리 결과 알림', '알림 토스트'),
  planned('tooltip', 'Tooltip', '기본 컴포넌트', '도움말 말풍선', '툴팁'),
  planned('form-field', 'FormField', '기본 컴포넌트', '라벨·필수 표시·오류 메시지', '폼 라벨'),

  planned('business-number', '사업자등록번호', '한국 특화 입력', '자동 하이픈과 검증 (000-00-00000)', 'business registration'),
  planned('corporate-number', '법인등록번호', '한국 특화 입력', '자동 하이픈과 검증 (000000-0000000)', 'corporate registration'),
  planned('phone', '전화번호', '한국 특화 입력', '일반·휴대폰 번호 자동 하이픈', 'phone mobile 휴대폰'),
  planned('amount', '금액', '한국 특화 입력', '원화 콤마와 한글 금액 보조 표시', 'amount money 원화'),

  planned('data-grid', 'DataGrid', '그리드', '다단 헤더·고정 컬럼·행 상태(I/U/D)·합계·가상 스크롤·엑셀', '그리드 테이블 table'),

  planned('page-header', 'PageHeader', '화면 패턴', '화면 제목·브레드크럼·화면 버튼 영역', '페이지 헤더'),
  planned('search-panel', 'SearchPanel', '화면 패턴', '조회조건 영역 (Enter로 조회, 접기·펼치기)', '조회조건 검색'),
  planned('list-detail', 'ListDetail', '화면 패턴', '목록 그리드 + 상세 폼', '목록 상세'),
  planned('master-detail', 'MasterDetail', '화면 패턴', '마스터 그리드 + 디테일 그리드', '마스터 디테일'),
];

export function findDoc(slug: string | undefined): DocEntry | undefined {
  return docs.find((d) => d.slug === slug);
}

export const readyCount = docs.filter((d) => d.status === 'ready' && d.group !== '시작하기' && d.group !== '기초').length;
export const componentCount = docs.filter((d) => d.group !== '시작하기' && d.group !== '기초').length;
