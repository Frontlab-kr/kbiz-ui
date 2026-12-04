import type { ReactNode } from 'react';

/** 행 상태. 신규(I)·수정(U)·삭제(D). 변경 없는 행은 `undefined`. */
export type RowStatus = 'I' | 'U' | 'D';

/** 셀 값 종류. 표시 형식·정렬·편집기가 이 값에 따라 정해진다. */
export type GridColumnType = 'text' | 'number' | 'date' | 'select' | 'checkbox';

export type SummaryType = 'sum' | 'avg' | 'count' | 'min' | 'max';

export interface GridOption {
  value: string;
  label: string;
}

export interface GridColumn<T> {
  /** 행 데이터의 필드 이름. 다단 헤더의 묶음 열은 생략하고 `children`을 준다. */
  key?: keyof T & string;
  /** 헤더 글자. 엑셀 머리글과 편집기 이름으로도 쓴다. */
  title: string;
  /** 하위 열. 주면 다단 헤더의 묶음이 된다. */
  children?: GridColumn<T>[];
  /** 값 종류. @default 'text' */
  type?: GridColumnType;
  /** 너비(px). @default 120 */
  width?: number;
  /** 최소 너비(px). @default 48 */
  minWidth?: number;
  /** 정렬. 기본은 숫자 오른쪽, 날짜·선택·체크 가운데, 나머지 왼쪽. */
  align?: 'left' | 'center' | 'right';
  /** 왼쪽(`left`)이나 오른쪽(`right`)에 고정 */
  fixed?: 'left' | 'right';
  /** 헤더를 눌러 정렬. @default true */
  sortable?: boolean;
  /** 너비 조절. @default true */
  resizable?: boolean;
  /** 편집 가능. 함수면 행마다 정한다. */
  editable?: boolean | ((row: T) => boolean);
  /** 필수 입력. 헤더에 *를 붙이고 `validate()`에서 검사한다. */
  required?: boolean;
  /** 값 검사. 오류 메시지를 돌려주면 오류다. */
  validator?: (value: unknown, row: T) => string | undefined;
  /** `select` 종류의 선택지 */
  options?: GridOption[];
  /** `number` 종류의 소수 자릿수. @default 0 */
  precision?: number;
  /** 표시 형식을 직접 정한다. 편집 값에는 영향이 없다. 엑셀 내보내기에는 쓰이지 않으므로(원본 값이 나간다) 화면에서 가린 개인정보는 `exportValue`도 함께 준다. */
  render?: (value: unknown, row: T) => ReactNode;
  /** 엑셀로 내보내거나 복사(Ctrl+C)할 값. 주면 원본 대신 이 값을 쓴다. 예: 휴대전화 가운데 자리 가림. */
  exportValue?: (value: unknown, row: T) => string | number | boolean | null;
  /** 엑셀 내보내기·복사에 넣을지. 화면에만 필요한 열(버튼·링크)이나 내보내면 안 되는 열은 `false`. @default true */
  exportable?: boolean;
  /** 합계 행에 보일 값 */
  summary?: SummaryType | ((rows: T[]) => ReactNode);
  /** 헤더 아래 필터 칸. 기본은 그리드의 `filterable`을 따른다. 글자·숫자·날짜는 포함 검색, 선택·체크는 목록에서 고른다. */
  filterable?: boolean;
}

/** 그리드 페이지 나누기 설정 */
export interface GridPagination {
  /** 현재 페이지(제어). 1부터 센다. */
  current?: number;
  /** 처음 페이지(비제어). @default 1 */
  defaultCurrent?: number;
  /** 페이지당 행 수(제어) */
  pageSize?: number;
  /** 처음 페이지당 행 수(비제어). @default 20 */
  defaultPageSize?: number;
  /** 전체 건수. 주면 서버 페이지 모드가 된다: `data`는 현재 페이지 행만 넣고, `onChange`에서 다시 조회한다. */
  total?: number;
  /** 페이지나 페이지당 행 수가 바뀔 때 */
  onChange?: (page: number, pageSize: number) => void;
  /** 페이지당 행 수 선택지. @default [20, 50, 100] */
  pageSizeOptions?: number[];
  /** 페이지당 행 수 선택 상자. @default true */
  showSizeChanger?: boolean;
  /** 전체 건수 표시. @default true */
  showTotal?: boolean;
  /** 페이지 번호 입력 칸. @default false */
  showQuickJumper?: boolean;
}

export interface GridRow<T> {
  /** 그리드 안에서 쓰는 행 키. 신규 행은 `new-1` 형식이다. */
  key: string;
  data: T;
  status?: RowStatus;
}

export interface GridChanges<T> {
  created: T[];
  updated: T[];
  deleted: T[];
}

export interface GridValidationError {
  rowKey: string;
  columnKey: string;
  title: string;
  message: string;
}

export interface CellChange<T> {
  rowKey: string;
  row: T;
  columnKey: string;
  value: unknown;
  oldValue: unknown;
}

export interface ExcelExportOptions {
  /** 파일 이름(확장자 제외). @default 'data' */
  fileName?: string;
  /** 시트 이름. @default 'Sheet1' */
  sheetName?: string;
  /** 선택한 행만. @default false */
  selectedOnly?: boolean;
}

export interface ExcelImportOptions {
  /** `append`는 신규 행으로 덧붙이고, `replace`는 기존 행을 모두 삭제 처리한 뒤 넣는다. @default 'append' */
  mode?: 'append' | 'replace';
}

export interface DataGridRef<T> {
  /** 삭제 표시 행을 뺀 현재 데이터 */
  getData(): T[];
  /** 상태를 포함한 모든 행 */
  getRows(): GridRow<T>[];
  /** 저장할 변경 행. 신규·수정·삭제로 나눠 준다. */
  getChanges(): GridChanges<T>;
  hasChanges(): boolean;
  /** 행 추가. 추가한 행 키를 돌려주고 첫 편집 칸으로 포커스를 옮긴다. */
  addRow(data?: Partial<T>, options?: { at?: 'start' | 'end'; focus?: boolean }): string;
  /** 행 삭제. 키를 생략하면 체크한 행. 신규 행은 바로 빠지고, 나머지는 삭제(D)로 표시된다. */
  deleteRows(keys?: string[]): void;
  /** 삭제 표시를 되돌린다. 키를 생략하면 체크한 행. */
  restoreRows(keys?: string[]): void;
  /** 행 값을 바꾼다. 상세 폼과 연결할 때 쓴다. */
  updateRow(key: string, patch: Partial<T>): void;
  /** 저장이 끝난 뒤 호출. 현재 값을 원본으로 삼고 상태 표시를 지운다. */
  commit(): void;
  /** 모든 변경을 취소하고 원본으로 되돌린다. */
  revert(): void;
  getSelectedRows(): T[];
  getSelectedKeys(): string[];
  setSelectedKeys(keys: string[]): void;
  /** 필수·검사 함수로 확인하고 오류 목록을 돌려준다. 오류가 있으면 첫 칸으로 포커스를 옮긴다. */
  validate(): GridValidationError[];
  focusCell(rowKey: string, columnKey: string): void;
  exportExcel(options?: ExcelExportOptions): Promise<void>;
  /** 페이지로 이동한다(페이지 나누기를 쓸 때). */
  setPage(page: number): void;
  /** 열 필터를 바꾼다. 키는 열 키, 값은 검색어(선택·체크 열은 값). */
  setFilters(filters: Record<string, string>): void;
  /** 열 필터를 모두 지운다. */
  clearFilters(): void;
  /** 열 순서·숨김·너비를 처음대로 되돌린다(`stateKey` 저장값도 지운다). */
  resetColumnState(): void;
  /** 엑셀 파일을 읽어 행으로 넣는다. 첫 행의 머리글을 열 제목과 맞춘다. 넣은 행 수를 돌려준다. */
  importExcel(file: Blob, options?: ExcelImportOptions): Promise<number>;
}
