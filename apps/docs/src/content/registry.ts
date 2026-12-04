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

export const groups = ['시작하기', '기초', '버튼·입력', '선택', '날짜·시간', '데이터 표시', '피드백', '탐색', '오버레이', '그리드', '차트', '화면 패턴'] as const;

export const docs: DocEntry[] = [
  ready('introduction', '소개', '시작하기', '한국 업무 화면을 위한 디자인 시스템의 목표와 원칙', () => import('./guides/Introduction')),
  ready('installation', '설치', '시작하기', '패키지 설치와 CSS 불러오기', () => import('./guides/Installation'), 'install npm pnpm'),

  ready('tokens', '디자인 토큰', '기초', '색·간격·타이포·그림자를 CSS 변수로 제공', () => import('./guides/Tokens'), 'token css variable color'),
  ready('density', '밀도', '기초', '기본(32px)과 촘촘하게(28px) 크기 전환', () => import('./guides/Density'), 'density compact'),
  ready('theming', '테마·브랜드 색', '기초', 'CSS 변수만 바꿔 회사 브랜드 색 적용', () => import('./guides/Theming'), 'theme brand color'),
  ready('icons', '아이콘', '기초', 'Google Material Symbols 약 3,900개를 React 컴포넌트로', () => import('./guides/Icons'), 'icon material symbols google 아이콘'),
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

  ready('pagination', 'Pagination', '탐색', '페이지 나누기 — 전체 건수·페이지당 건수·바로 가기', () => import('./components/pagination/PaginationDoc'), '페이지 페이징 paging'),
  ready('tag', 'Tag', '데이터 표시', '상태·분류를 짧게 보여 주는 꼬리표', () => import('./components/tag/TagDoc'), '태그 꼬리표 라벨 칩 chip'),
  ready('badge', 'Badge', '데이터 표시', '개수·새 소식 표시', () => import('./components/badge/BadgeDoc'), '배지 개수 알림 숫자'),
  ready('divider', 'Divider', '데이터 표시', '영역을 나누는 구분선', () => import('./components/divider/DividerDoc'), '구분선 hr 선'),
  ready('empty', 'Empty', '데이터 표시', '조회 결과가 없을 때의 빈 상태 안내', () => import('./components/empty/EmptyDoc'), '빈 상태 데이터 없음'),
  ready('alert', 'Alert', '피드백', '화면 안에 고정으로 보이는 안내 상자', () => import('./components/alert/AlertDoc'), '알림 안내 경고 메시지'),
  ready('card', 'Card', '데이터 표시', '제목·버튼 영역이 있는 내용 묶음 상자', () => import('./components/card/CardDoc'), '카드 패널 박스 구역'),
  ready('descriptions', 'Descriptions', '데이터 표시', '라벨-값 쌍을 여러 칸으로 놓는 상세 보기 표', () => import('./components/descriptions/DescriptionsDoc'), '상세 보기 정보 표 라벨'),
  ready('spin', 'Spin', '피드백', '불러오는 중 표시와 내용 덮기', () => import('./components/spin/SpinDoc'), '로딩 스피너 불러오는 중'),
  ready('skeleton', 'Skeleton', '피드백', '불러오는 동안 내용 자리를 회색 막대로 표시', () => import('./components/skeleton/SkeletonDoc'), '스켈레톤 로딩 자리 표시'),
  ready('progress', 'Progress', '피드백', '업로드·일괄 처리 진행률 막대', () => import('./components/progress/ProgressDoc'), '진행률 프로그레스 막대'),
  ready('collapse', 'Collapse', '탐색', '접기·펼치기 패널(아코디언)', () => import('./components/collapse/CollapseDoc'), '아코디언 accordion 접기 펼치기 패널'),
  ready('steps', 'Steps', '탐색', '결재·신청처럼 순서가 있는 업무의 진행 단계', () => import('./components/steps/StepsDoc'), '단계 진행 결재 스텝'),
  ready('breadcrumb', 'Breadcrumb', '탐색', '메뉴 경로(현재 위치) 표시', () => import('./components/breadcrumb/BreadcrumbDoc'), '브레드크럼 경로 현재 위치'),
  ready('dropdown', 'Dropdown', '오버레이', '동작을 묶는 드롭다운 메뉴와 분할 버튼', () => import('./components/dropdown/DropdownDoc'), '드롭다운 메뉴 분할 버튼 dropdown menu'),
  ready('popover', 'Popover', '오버레이', '눌러서 여는 말풍선 (요약·간단한 설정)', () => import('./components/popover/PopoverDoc'), '팝오버 말풍선'),
  ready('popconfirm', 'Popconfirm', '오버레이', '버튼 옆에 뜨는 짧은 확인', () => import('./components/popconfirm/PopconfirmDoc'), '확인 삭제 팝컨펌 confirm'),
  ready('drawer', 'Drawer', '오버레이', '옆에서 나오는 상세 패널', () => import('./components/drawer/DrawerDoc'), '드로어 패널 사이드'),
  ready('segmented', 'Segmented', '선택', '버튼 묶음 모양으로 하나 고르기(일·주·월 전환)', () => import('./components/segmented/SegmentedDoc'), '세그먼트 토글 전환 탭'),
  ready('space', 'Space', '버튼·입력', '버튼·입력을 같은 간격으로 늘어놓기(툴바·버튼 줄)', () => import('./components/space/SpaceDoc'), '간격 툴바 버튼 묶음 space'),
  ready('month-picker', 'MonthPicker', '날짜·시간', '연월 선택 (YYYY.MM) — 정산월·기준월', () => import('./components/month-picker/MonthPickerDoc'), '월 연월 정산월 month'),
  ready('time-picker', 'TimePicker', '날짜·시간', '시각 입력 (HH:mm) — 숫자 입력·↑↓·목록', () => import('./components/time-picker/TimePickerDoc'), '시간 시각 time'),
  ready('upload', 'Upload', '버튼·입력', '파일 첨부 (형식·크기·개수 검사, 끌어다 놓기)', () => import('./components/upload/UploadDoc'), '첨부 파일 업로드 file'),
  ready('timeline', 'Timeline', '데이터 표시', '처리 이력·결재 진행·배송 추적을 시간 순서로 보여 주는 타임라인', () => import('./components/timeline/TimelineDoc'), '타임라인 이력 히스토리 history 결재 배송 추적 로그'),
  ready('statistic', 'Statistic', '데이터 표시', '대시보드 KPI 숫자와 증감 표시', () => import('./components/statistic/StatisticDoc'), '통계 수치 KPI 지표 대시보드 숫자 증감'),
  ready('avatar', 'Avatar', '데이터 표시', '담당자·작성자·결재자를 사진이나 이름 글자로 표시', () => import('./components/avatar/AvatarDoc'), '아바타 프로필 사진 담당자 사용자 avatar'),
  ready('result', 'Result', '피드백', '처리 결과·오류 화면 (완료·실패·403·404·500)', () => import('./components/result/ResultDoc'), '결과 완료 실패 오류 403 404 500 result'),
  ready('tree', 'Tree', '데이터 표시', '계층 목록 — 메뉴 권한·부서 조직도·코드 분류', () => import('./components/tree/TreeDoc'), '트리 계층 조직도 부서 메뉴 권한 tree'),
  ready('transfer', 'Transfer', '선택', '두 목록 사이로 옮겨 고르기 — 권한 부여·그룹 배정', () => import('./components/transfer/TransferDoc'), '이동 목록 권한 배정 셔틀 transfer'),
  ready('calendar', 'Calendar', '날짜·시간', '월간 일정표 — 일정·휴가·배송 예정을 한 달 판에 표시', () => import('./components/calendar/CalendarDoc'), '캘린더 일정 달력 월간 스케줄 schedule'),
  ready('slider', 'Slider', '버튼·입력', '끌어서 숫자·범위 고르기 (가격 범위·비율)', () => import('./components/slider/SliderDoc'), '슬라이더 범위 range 가격'),
  // @register — 새 컴포넌트 문서는 이 줄 위에 추가된다(scripts/kb-register).

  ready('data-grid', 'DataGrid', '그리드', '다단 헤더·고정 컬럼·행 상태(I/U/D)·합계·가상 스크롤·엑셀', () => import('./components/data-grid/DataGridDoc'), '그리드 테이블 table'),

  ready('bar-chart', 'BarChart', '차트', '막대 차트 — 여러 계열·쌓기·가로 막대', () => import('./components/bar-chart/BarChartDoc'), '차트 막대 chart bar'),
  ready('line-chart', 'LineChart', '차트', '선 차트 — 추이·여러 계열·곡선·빈 값 끊김', () => import('./components/line-chart/LineChartDoc'), '차트 선 꺾은선 추이 chart line'),
  ready('area-chart', 'AreaChart', '차트', '영역 차트 — 누적·쌓은 영역', () => import('./components/area-chart/AreaChartDoc'), '차트 영역 누적 chart area'),
  ready('combo-chart', 'ComboChart', '차트', '혼합 차트 — 막대+선·오른쪽 축', () => import('./components/combo-chart/ComboChartDoc'), '차트 혼합 복합 이중축 chart combo'),
  ready('pie-chart', 'PieChart', '차트', '원·도넛 차트 — 항목별 비율, 가운데 합계', () => import('./components/pie-chart/PieChartDoc'), '차트 원 도넛 파이 비율 chart pie donut'),
  ready('sparkline', 'Sparkline', '차트', '스파크라인 — 요약 카드 안 작은 추세선', () => import('./components/sparkline/SparklineDoc'), '차트 추세 스파크라인 요약 카드 chart sparkline trend'),
  ready('gauge', 'Gauge', '차트', '반원 게이지 — 목표 달성률', () => import('./components/gauge/GaugeDoc'), '차트 게이지 달성률 목표 미터 chart gauge meter'),
  // @register-chart — 차트 문서는 이 줄 위에 추가한다.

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
