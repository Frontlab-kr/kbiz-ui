import {
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  createSortedRowModel,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
  type Column,
  type ColumnDef,
  type Header,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ClipboardEvent,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { Pagination } from '@kbiz-ui/react';
import { fromClipboardText, parseTSV, toClipboardText, toTSV } from './clipboard';
import { ColumnSettings } from './ColumnSettings';
import { applyOrder, applyVisibility, loadColumnState, saveColumnState, topId } from './columnState';
import { CellEditor, type EditMove } from './editors';
import { FilterInput } from './FilterInput';
import { matchFilter, type GridFilters } from './filter';
import { readXlsx, downloadBytes, fromSerial, writeXlsx, columnName, type XlsxValue } from './excel/xlsx';
import { defaultAlign, formatNumber, formatValue, isEmpty, parseDate, summarize, type DateFormat } from './format';
import * as store from './rows';
import type {
  CellChange,
  DataGridRef,
  ExcelExportOptions,
  ExcelImportOptions,
  GridColumn,
  GridPagination,
  GridRow,
  GridValidationError,
  RowStatus,
} from './types';
import styles from './DataGrid.module.css';

export interface DataGridProps<T> {
  /** 열 정의. `children`을 주면 다단 헤더가 된다. */
  columns: GridColumn<T>[];
  /** 조회한 데이터. 새 배열이 들어오면 변경 상태를 지우고 다시 시작한다. */
  data: readonly T[];
  /** 행을 구분하는 필드 이름이나 함수 */
  rowKey: (keyof T & string) | ((row: T) => string);
  /** 그리드 이름(화면 읽기 프로그램용). `aria-labelledby`가 없으면 꼭 준다. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** 높이. 넘치면 그리드 안에서 스크롤된다. @default 400 */
  height?: number | string;
  /** 행 선택 체크박스 열 */
  rowSelection?: boolean;
  /** 행 번호 열 */
  rowNumber?: boolean;
  /** 행 상태(신규·수정·삭제) 열. 기본은 편집 가능한 열이 있으면 보인다. */
  rowStatus?: boolean;
  /** 날짜 표시 형식. @default 'YYYY.MM.DD' */
  dateFormat?: DateFormat;
  /** 합계 행. 글자를 주면 합계 행 제목이 된다. @default false */
  summary?: boolean | string;
  /** 조회 중 표시 */
  loading?: boolean;
  /** 데이터가 없을 때 문구 */
  emptyText?: ReactNode;
  /** `addRow()`로 추가하는 행의 기본값 */
  newRow?: () => Partial<T>;
  /** 이 행 수보다 많으면 보이는 행만 그린다(가상 스크롤). @default 100 */
  virtualThreshold?: number;
  /** 셀 값을 바꿨을 때 */
  onCellChange?: (change: CellChange<T>) => void;
  /** 행이 추가·수정·삭제됐을 때. 상태를 포함한 전체 행을 준다. */
  onRowsChange?: (rows: GridRow<T>[]) => void;
  /** 현재 행(포커스가 있는 행)이 바뀔 때. 목록-상세 화면에서 상세를 바꿀 때 쓴다. */
  onActiveRowChange?: (row: T | null, key: string | null) => void;
  /** 체크한 행이 바뀔 때 */
  onSelectionChange?: (keys: string[], rows: T[]) => void;
  /** 행을 두 번 눌렀을 때(편집 가능한 칸이 아닐 때) */
  onRowDoubleClick?: (row: T, key: string) => void;
  /**
   * 페이지 나누기. `true`면 받은 데이터를 화면에서 나눈다(클라이언트 모드).
   * `total`을 주면 서버 모드: `data`에는 현재 페이지 행만 넣고 `onChange`에서 다시 조회한다.
   */
  pagination?: boolean | GridPagination;
  /** 모든 열에 헤더 아래 필터 칸을 둔다. 열마다 `filterable`로 따로 정할 수 있다. @default false */
  filterable?: boolean;
  /** 필터가 바뀔 때. 서버 페이지 모드에서는 이 값으로 다시 조회한다. */
  onFilterChange?: (filters: GridFilters) => void;
  /** 그리드 위에 '열 설정' 버튼(열 보이기·순서)을 둔다. @default false */
  columnSettings?: boolean;
  /** 열 보이기(제어). `{ 열키: false }`면 숨긴다. */
  columnVisibility?: Record<string, boolean>;
  /** 처음 열 보이기(비제어) */
  defaultColumnVisibility?: Record<string, boolean>;
  /** 열 보이기가 바뀔 때. 모든 열의 보이기 여부를 준다. */
  onColumnVisibilityChange?: (visibility: Record<string, boolean>) => void;
  /** 열 순서·숨김·너비를 이 이름으로 브라우저(localStorage)에 저장해 다음에 들어와도 유지한다. 화면마다 다른 이름을 쓴다. */
  stateKey?: string;
  /** 체크한 행을 Ctrl+C로 복사할 때 머리글 줄을 함께 복사한다. @default true */
  copyHeaders?: boolean;
  className?: string;
  style?: CSSProperties;
}

const features = tableFeatures({
  columnSizingFeature,
  columnResizingFeature,
  columnPinningFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, text: sortFn_text },
});

type Row<T> = GridRow<T>;
type Def<T> = ColumnDef<typeof features, Row<T>, unknown>;
type Col<T> = Column<typeof features, Row<T>, unknown>;
type Hdr<T> = Header<typeof features, Row<T>, unknown>;

const SELECT = '__select';
const NUMBER = '__no';
const STATUS = '__status';
const SPECIAL = new Set([SELECT, NUMBER, STATUS]);

const STATUS_LABEL: Record<RowStatus, string> = { I: '신규', U: '수정', D: '삭제' };

interface Active {
  /** 화면 순서의 행 번호. -1은 헤더. */
  row: number;
  col: number;
}

interface Editing {
  rowKey: string;
  colId: string;
  initialText?: string;
}

function flattenLeaves<T>(cols: GridColumn<T>[], out: GridColumn<T>[] = [], inherited?: 'left' | 'right'): GridColumn<T>[] {
  for (const c of cols) {
    const fixed = c.fixed ?? inherited;
    if (c.children?.length) flattenLeaves(c.children, out, fixed);
    else if (c.key) out.push(fixed && !c.fixed ? { ...c, fixed } : c);
  }
  return out;
}

function toDefs<T>(cols: GridColumn<T>[], path = 'g'): Def<T>[] {
  return cols.map((c, i): Def<T> => {
    if (c.children?.length) {
      return { id: `${path}-${i}`, header: c.title, columns: toDefs(c.children, `${path}-${i}`) } as Def<T>;
    }
    const key = c.key!;
    return {
      id: key,
      header: c.title,
      accessorFn: (r: Row<T>) => (r.data as Record<string, unknown>)[key],
      size: c.width ?? 120,
      minSize: c.minWidth ?? 48,
      maxSize: 1200,
      enableSorting: c.sortable !== false,
      enableResizing: c.resizable !== false,
      sortFn: c.type === 'number' ? 'basic' : 'alphanumeric',
      sortUndefined: 'last',
      sortDescFirst: false,
    } as Def<T>;
  });
}

function editableFor<T>(col: GridColumn<T> | undefined, row: Row<T>): boolean {
  if (!col || row.status === 'D') return false;
  return typeof col.editable === 'function' ? col.editable(row.data) : !!col.editable;
}

function isLeaf<T>(column: Col<T>): boolean {
  return !column.columns?.length;
}

function leafHeaders<T>(h: Hdr<T>): Hdr<T>[] {
  return h.subHeaders.length ? h.subHeaders.flatMap((s) => leafHeaders(s)) : [h];
}

function DataGridInner<T>(props: DataGridProps<T>, ref: Ref<DataGridRef<T>>) {
  const {
    columns,
    data,
    rowKey,
    height = 400,
    rowSelection = false,
    rowNumber = false,
    dateFormat = 'YYYY.MM.DD',
    summary = false,
    loading = false,
    emptyText = '조회된 데이터가 없습니다.',
    newRow,
    virtualThreshold = 100,
    onCellChange,
    onRowsChange,
    onActiveRowChange,
    onSelectionChange,
    onRowDoubleClick,
    pagination,
    filterable = false,
    onFilterChange,
    columnSettings = false,
    stateKey,
    copyHeaders = true,
    className,
    style,
  } = props;

  // ---------- 열 설정(순서·숨김·너비) ----------
  const [saved] = useState(() => loadColumnState(stateKey));
  const defaultHidden = () =>
    Object.entries(props.defaultColumnVisibility ?? {})
      .filter(([, v]) => v === false)
      .map(([k]) => k);
  const [order, setOrder] = useState<string[]>(saved?.order ?? []);
  const [innerHidden, setInnerHidden] = useState<string[]>(() => saved?.hidden ?? defaultHidden());
  const hiddenList = props.columnVisibility
    ? Object.entries(props.columnVisibility)
        .filter(([, v]) => v === false)
        .map(([k]) => k)
    : innerHidden;
  const hiddenSig = hiddenList.join('\u0000');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const hidden = useMemo(() => new Set(hiddenList), [hiddenSig]);
  const [columnSizing, setColumnSizing] = useState<Record<string, number>>(saved?.widths ?? {});
  const orderedColumns = useMemo(() => applyOrder(columns, order), [columns, order]);
  const shownColumns = useMemo(() => applyVisibility(orderedColumns, hidden), [orderedColumns, hidden]);
  const allLeaves = useMemo(() => flattenLeaves(columns), [columns]);

  useEffect(() => {
    saveColumnState(stateKey, { order, hidden: [...hidden], widths: columnSizing });
  }, [stateKey, order, hidden, columnSizing]);

  const setHidden = (next: string[]) => {
    if (!props.columnVisibility) setInnerHidden(next);
    const set = new Set(next);
    props.onColumnVisibilityChange?.(Object.fromEntries(allLeaves.map((c) => [c.key as string, !set.has(c.key as string)])));
  };
  const toggleColumn = (key: string, visible: boolean) =>
    setHidden(visible ? hiddenList.filter((k) => k !== key) : [...hiddenList.filter((k) => k !== key), key]);
  const moveColumn = (id: string, delta: -1 | 1) => {
    const ids = orderedColumns.map(topId);
    const i = ids.indexOf(id);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j]!, ids[i]!];
    setOrder(ids);
  };
  const resetColumnState = () => {
    setOrder([]);
    setColumnSizing({});
    setHidden(defaultHidden());
  };

  const leaves = useMemo(() => flattenLeaves(shownColumns), [shownColumns]);
  const leafById = useMemo(() => new Map(leaves.map((c) => [c.key as string, c])), [leaves]);

  // ---------- 페이지 ----------
  const pg: GridPagination | null = pagination ? (pagination === true ? {} : pagination) : null;
  const serverPaging = !!pg && pg.total !== undefined;
  const [innerPage, setInnerPage] = useState(pg?.defaultCurrent ?? 1);
  const [innerPageSize, setInnerPageSize] = useState(pg?.defaultPageSize ?? 20);
  const pageSize = Math.max(1, pg?.pageSize ?? innerPageSize);
  const showStatus = props.rowStatus ?? leaves.some((c) => !!c.editable);

  const getKey = useCallback(
    (row: T) => (typeof rowKey === 'function' ? rowKey(row) : String((row as Record<string, unknown>)[rowKey])),
    [rowKey],
  );

  // 작업 사본. data가 바뀌면(다시 조회) 새로 만든다.
  const [rowStore, setRowStoreState] = useState(() => store.createStore(data, getKey));
  // 같은 이벤트 안에서 여러 메서드를 이어 불러도 최신 상태를 쓰도록 ref에도 둔다.
  const storeRef = useRef(rowStore);
  storeRef.current = rowStore;
  const setRowStore = (next: store.RowStore<T>) => {
    storeRef.current = next;
    setRowStoreState(next);
  };
  const [source, setSource] = useState(data);
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [errors, setErrors] = useState<Map<string, string>>(() => new Map());
  const [active, setActive] = useState<Active>({ row: 0, col: 0 });
  const [editing, setEditing] = useState<Editing | null>(null);
  // 다시 조회해도 보던 행(같은 키)이 있으면 그 행에 머문다.
  const prevActiveKey = useRef<string | null>(null);
  const restoreKey = useRef<string | null>(null);
  const renotify = useRef(false);
  const skipNotify = useRef(false);
  if (source !== data) {
    restoreKey.current = prevActiveKey.current;
    renotify.current = true;
    setSource(data);
    setRowStore(store.createStore(data, getKey));
    setSelected(new Set());
    setErrors(new Map());
    setEditing(null);
    setActive({ row: 0, col: active.col });
    // 다시 조회하면 첫 페이지로(서버 페이지 모드는 부모가 정한다).
    if (pg && !serverPaging && pg.current === undefined) setInnerPage(1);
  }

  const numberWidth = Math.max(48, String(serverPaging ? (pg!.total ?? 0) : rowStore.rows.length).length * 8 + 20);
  const defs = useMemo<Def<T>[]>(() => {
    const special: Def<T>[] = [];
    if (rowSelection) special.push({ id: SELECT, header: '선택', size: 36, minSize: 36, enableSorting: false, enableResizing: false } as Def<T>);
    if (rowNumber) special.push({ id: NUMBER, header: '번호', size: numberWidth, minSize: 40, enableSorting: false, enableResizing: false } as Def<T>);
    if (showStatus) special.push({ id: STATUS, header: '상태', size: 48, minSize: 44, enableSorting: false, enableResizing: false } as Def<T>);
    return [...special, ...toDefs(shownColumns)];
  }, [shownColumns, rowSelection, rowNumber, showStatus, numberWidth]);

  const pinning = useMemo(
    () => ({
      start: [
        ...[SELECT, NUMBER, STATUS].filter((id) => defs.some((d) => d.id === id)),
        ...leaves.filter((c) => c.fixed === 'left').map((c) => c.key as string),
      ],
      end: leaves.filter((c) => c.fixed === 'right').map((c) => c.key as string),
    }),
    [defs, leaves],
  );
  const [columnPinning, setColumnPinning] = useState(pinning);
  if (columnPinning !== pinning && JSON.stringify(columnPinning) !== JSON.stringify(pinning)) setColumnPinning(pinning);

  const table = useTable({
    features,
    columns: defs,
    data: rowStore.rows,
    getRowId: (r: Row<T>) => r.key,
    columnResizeMode: 'onChange',
    enableSortingRemoval: true,
    state: { columnPinning, columnSizing },
    onColumnPinningChange: setColumnPinning,
    onColumnSizingChange: setColumnSizing,
  });

  // ---------- 정렬 → 필터 → 페이지 ----------
  const sortedRows = table.getRowModel().rows;
  const [filters, setFiltersState] = useState<GridFilters>({});
  const [filterSeq, setFilterSeq] = useState(0);
  const showFilterRow = leaves.some((c) => c.filterable ?? filterable);
  const activeFilters = useMemo(
    () => Object.entries(filters).filter(([k, v]) => v !== '' && v != null && leafById.has(k)),
    [filters, leafById],
  );
  const filteredRows = useMemo(
    () =>
      activeFilters.length
        ? sortedRows.filter(
            // 새로 추가한 행은 필터와 상관없이 보인다(입력하다 사라지지 않게).
            (r) =>
              r.original.status === 'I' ||
              activeFilters.every(([k, v]) => matchFilter(leafById.get(k)!, (r.original.data as Record<string, unknown>)[k], v, dateFormat)),
          )
        : sortedRows,
    [sortedRows, activeFilters, leafById, dateFormat],
  );
  const totalCount = serverPaging ? (pg!.total ?? 0) : filteredRows.length;
  const pageCount = Math.max(1, Math.ceil(totalCount / pageSize));
  const page = pg ? Math.min(pageCount, Math.max(1, pg.current ?? innerPage)) : 1;
  /** 화면 첫 행의 전체 순번(0부터). 행 번호 열에 쓴다. */
  const rowOffset = pg ? (page - 1) * pageSize : 0;
  /** 화면 첫 행이 filteredRows에서 몇 번째인지(클라이언트 페이지 모드에서만 0이 아니다). */
  const rowsStart = pg && !serverPaging ? rowOffset : 0;
  const rows = useMemo(
    () => (pg && !serverPaging ? filteredRows.slice(rowsStart, rowsStart + pageSize) : filteredRows),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filteredRows, !!pg, serverPaging, rowsStart, pageSize],
  );
  const headerGroups = table.getHeaderGroups();
  const leafColumns: Col<T>[] = useMemo(
    () => [...table.getStartLeafColumns(), ...table.getCenterLeafColumns(), ...table.getEndLeafColumns()],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [table, defs, columnPinning],
  );
  const colIndex = useMemo(() => new Map(leafColumns.map((c, i) => [c.id, i])), [leafColumns]);
  const lastStart = table.getStartLeafColumns().at(-1)?.id;
  const firstEnd = table.getEndLeafColumns()[0]?.id;

  const scrollRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLTableElement>(null);
  const focusPending = useRef(false);

  const virtual = rows.length > virtualThreshold;
  const virtualizer = useVirtualizer({
    count: virtual ? rows.length : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 32,
    overscan: 12,
    getItemKey: (i) => rows[i]?.id ?? i,
  });
  const items = virtual ? virtualizer.getVirtualItems() : [];
  const visible = virtual ? items.map((it) => it.index) : rows.map((_, i) => i);
  const padTop = virtual && items.length ? items[0]!.start : 0;
  const padBottom = virtual && items.length ? virtualizer.getTotalSize() - items[items.length - 1]!.end : 0;

  const liveRows = useMemo(() => rowStore.rows.filter((r) => r.status !== 'D'), [rowStore.rows]);
  /** 필터를 적용한 살아 있는 행(합계·건수에 쓴다) */
  const filteredLive = useMemo(
    () => (activeFilters.length ? filteredRows.map((r) => r.original).filter((r) => r.status !== 'D') : liveRows),
    [activeFilters.length, filteredRows, liveRows],
  );
  const [message, setMessage] = useState('');

  // 알림
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    onRowsChange?.(rowStore.rows);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowStore.rows]);

  const activeRow = active.row >= 0 ? rows[active.row]?.original : undefined;
  const activeKey = activeRow?.key ?? null;
  prevActiveKey.current = activeKey;
  const lastActive = useRef<string | null | undefined>(undefined);
  // 다시 조회한 뒤 보던 행을 찾아 그 페이지·행으로 옮긴다(알림 effect보다 먼저 돈다).
  useEffect(() => {
    const key = restoreKey.current;
    restoreKey.current = null;
    if (key == null) return;
    const idx = filteredRows.findIndex((r) => r.original.key === key);
    if (idx < 0) return;
    let row = idx;
    if (pg && !serverPaging) {
      const target = Math.floor(idx / pageSize) + 1;
      if (target !== page) {
        if (pg.current !== undefined) return;
        setInnerPage(target);
      }
      row = idx - (target - 1) * pageSize;
    }
    if (row !== active.row) {
      skipNotify.current = true;
      setActive((a) => ({ row, col: a.col }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowStore]);
  useEffect(() => {
    if (skipNotify.current) {
      skipNotify.current = false;
      return;
    }
    // 다시 조회하면 같은 행이어도 새 값으로 한 번 더 알린다.
    if (renotify.current) {
      renotify.current = false;
      lastActive.current = undefined;
    }
    if (lastActive.current === activeKey) return;
    lastActive.current = activeKey;
    onActiveRowChange?.(activeRow?.data ?? null, activeKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, rowStore]);

  const changeSelection = (next: Set<string>) => {
    setSelected(next);
    const rowsByKey = new Map(rowStore.rows.map((r) => [r.key, r.data]));
    onSelectionChange?.([...next], [...next].map((k) => rowsByKey.get(k)!).filter(Boolean));
  };

  const changePage = (next: number, nextSize = pageSize) => {
    const count = Math.max(1, Math.ceil(totalCount / nextSize));
    const p = Math.min(count, Math.max(1, next));
    if (p === page && nextSize === pageSize) return;
    if (pg?.current === undefined) setInnerPage(p);
    if (pg?.pageSize === undefined) setInnerPageSize(nextSize);
    pg?.onChange?.(p, nextSize);
    setEditing(null);
    setActive((a) => ({ row: a.row < 0 ? a.row : 0, col: a.col }));
    scrollRef.current?.scrollTo?.({ top: 0 });
  };

  const applyFilters = (next: GridFilters) => {
    setFiltersState(next);
    onFilterChange?.(next);
    setEditing(null);
    setActive((a) => ({ row: a.row < 0 ? a.row : 0, col: a.col }));
    if (pg && !serverPaging) {
      if (pg.current === undefined) setInnerPage(1);
      else if (page !== 1) pg.onChange?.(1, pageSize);
    }
  };
  const clearFilters = () => {
    if (!Object.keys(filters).length) return;
    applyFilters({});
    setFilterSeq((n) => n + 1);
  };

  // 다른 페이지에 있거나 필터에 걸린 행으로 포커스를 옮길 때: 페이지·필터를 바꾼 뒤 다음 그리기에서 옮긴다.
  const pendingFocus = useRef<{ key: string; col: string } | null>(null);
  const focusRow = (key: string, columnKey: string | undefined) => {
    const c = columnKey !== undefined ? colIndex.get(columnKey) : undefined;
    const col = c ?? Math.max(0, leafColumns.findIndex((x) => !SPECIAL.has(x.id)));
    const inPage = rows.findIndex((x) => x.id === key);
    if (inPage >= 0) {
      pendingFocus.current = null;
      moveTo(inPage, col);
      return;
    }
    pendingFocus.current = { key, col: leafColumns[col]?.id ?? '' };
    const idx = filteredRows.findIndex((x) => x.id === key);
    if (idx >= 0) {
      if (pg && !serverPaging) changePage(Math.floor(idx / pageSize) + 1);
    } else if (sortedRows.some((x) => x.id === key) && activeFilters.length) clearFilters();
  };

  // 포커스 이동
  const moveTo = (row: number, col: number, focus = true) => {
    const r = Math.max(-1, Math.min(rows.length - 1, row));
    const c = Math.max(0, Math.min(leafColumns.length - 1, col));
    setActive({ row: r, col: c });
    if (focus) {
      focusPending.current = true;
      if (virtual && r >= 0) virtualizer.scrollToIndex(r, { align: 'auto' });
    }
  };

  useLayoutEffect(() => {
    if (!focusPending.current || editing) return;
    let tries = 0;
    const tryFocus = () => {
      const el = gridRef.current?.querySelector<HTMLElement>(`[data-row="${active.row}"][data-col="${active.col}"]`);
      if (el) {
        focusPending.current = false;
        el.focus({ preventScroll: false });
      } else if (tries++ < 5) requestAnimationFrame(tryFocus);
    };
    tryFocus();
  });

  // 페이지·필터를 바꾼 뒤 기다리던 행으로 포커스를 옮긴다(위의 포커스 효과보다 뒤에 둔다).
  useLayoutEffect(() => {
    const p = pendingFocus.current;
    if (!p) return;
    const inPage = rows.findIndex((x) => x.id === p.key);
    if (inPage >= 0) {
      pendingFocus.current = null;
      moveTo(inPage, Math.max(0, colIndex.get(p.col) ?? 0));
      return;
    }
    const idx = filteredRows.findIndex((x) => x.id === p.key);
    if (idx >= 0 && pg && !serverPaging) changePage(Math.floor(idx / pageSize) + 1);
    else if (idx < 0 && !rowStore.rows.some((r) => r.key === p.key)) pendingFocus.current = null;
  });

  // 헤더 높이만큼 스크롤 여백을 둬서 포커스한 칸이 고정 헤더에 가리지 않게 한다.
  const [scrollPad, setScrollPad] = useState({ top: 0, bottom: 0 });
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const top = grid.tHead?.getBoundingClientRect().height ?? 0;
    const bottom = grid.tFoot?.getBoundingClientRect().height ?? 0;
    if (top !== scrollPad.top || bottom !== scrollPad.bottom) setScrollPad({ top, bottom });
  });

  const setCellValue = (rowKeyValue: string, colId: string, value: unknown) => {
    const row = storeRef.current.rows.find((r) => r.key === rowKeyValue);
    if (!row) return;
    const oldValue = (row.data as Record<string, unknown>)[colId];
    if (Object.is(oldValue, value)) return;
    const next = store.updateRow(storeRef.current, rowKeyValue, { [colId]: value } as Partial<T>);
    setRowStore(next);
    if (errors.has(`${rowKeyValue}\u0000${colId}`)) {
      const e = new Map(errors);
      e.delete(`${rowKeyValue}\u0000${colId}`);
      setErrors(e);
    }
    const updated = next.rows.find((r) => r.key === rowKeyValue)!;
    onCellChange?.({ rowKey: rowKeyValue, row: updated.data, columnKey: colId, value, oldValue });
  };

  const startEdit = (rowIdx: number, colIdx: number, initialText?: string): boolean => {
    const row = rows[rowIdx]?.original;
    const colId = leafColumns[colIdx]?.id;
    if (!row || !colId) return false;
    const col = leafById.get(colId);
    if (!editableFor(col, row)) return false;
    if (col!.type === 'checkbox') {
      setCellValue(row.key, colId, !(row.data as Record<string, unknown>)[colId]);
      return true;
    }
    setActive({ row: rowIdx, col: colIdx });
    setEditing({ rowKey: row.key, colId, ...(initialText !== undefined ? { initialText } : {}) });
    return true;
  };

  const finishEdit = (value: unknown, move: EditMove, commit: boolean) => {
    if (!editing) return;
    if (commit) setCellValue(editing.rowKey, editing.colId, value);
    setEditing(null);
    const { row, col } = active;
    if (move === 'down') moveTo(row + 1, col);
    else if (move === 'up') moveTo(row - 1, col);
    else if (move === 'right') moveTo(col + 1 >= leafColumns.length ? row + 1 : row, col + 1 >= leafColumns.length ? 0 : col + 1);
    else if (move === 'left') moveTo(col - 1 < 0 ? row - 1 : row, col - 1 < 0 ? leafColumns.length - 1 : col - 1);
    else if (commit === false || move === null) {
      // Esc는 칸으로 포커스를 돌려준다. 바깥을 눌러 끝낸 경우는 포커스를 빼앗지 않는다.
      if (!commit) moveTo(row, col);
    }
  };

  const toggleRow = (key: string, rowIdx: number, shift: boolean) => {
    const next = new Set(selected);
    const anchorKey = anchor.current;
    const anchorIdx = anchorKey ? rows.findIndex((r) => r.id === anchorKey) : -1;
    const turnOn = !selected.has(key);
    if (shift && anchorIdx >= 0) {
      const [a, b] = anchorIdx < rowIdx ? [anchorIdx, rowIdx] : [rowIdx, anchorIdx];
      for (let i = a; i <= b; i++) {
        const id = rows[i]!.id;
        if (turnOn) next.add(id);
        else next.delete(id);
      }
    } else if (turnOn) next.add(key);
    else next.delete(key);
    anchor.current = key;
    changeSelection(next);
  };
  const anchor = useRef<string | null>(null);

  const selectableKeys = rows.map((r) => r.id);
  const allSelected = selectableKeys.length > 0 && selectableKeys.every((k) => selected.has(k));
  const someSelected = !allSelected && selectableKeys.some((k) => selected.has(k));
  const toggleAll = () => changeSelection(allSelected ? new Set() : new Set(selectableKeys));

  const resizeBy = (column: Col<T>, delta: number) => {
    const size = Math.max(column.columnDef.minSize ?? 48, column.getSize() + delta);
    table.setColumnSizing((old) => ({ ...old, [column.id]: size }));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTableElement>) => {
    if (editing || e.nativeEvent.isComposing) return;
    const target = e.target as HTMLElement;
    if (!target.matches('[data-col]')) return;
    const { row, col } = active;
    const page = Math.max(1, Math.floor((scrollRef.current?.clientHeight ?? 320) / 32) - 2);
    const column = leafColumns[col];
    const ctrl = e.ctrlKey || e.metaKey;
    let handled = true;

    if (row === -1 && column && e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      if (column.getCanResize()) resizeBy(column, e.key === 'ArrowLeft' ? -10 : 10);
    } else if (e.key === 'ArrowDown') moveTo(ctrl ? rows.length - 1 : row + 1, col);
    else if (e.key === 'ArrowUp') moveTo(ctrl ? -1 : row - 1, col);
    else if (e.key === 'ArrowRight') moveTo(row, ctrl ? leafColumns.length - 1 : col + 1);
    else if (e.key === 'ArrowLeft') moveTo(row, ctrl ? 0 : col - 1);
    else if (e.key === 'Home') moveTo(ctrl ? 0 : row, 0);
    else if (e.key === 'End') moveTo(ctrl ? rows.length - 1 : row, leafColumns.length - 1);
    else if (e.key === 'PageDown') moveTo(row + page, col);
    else if (e.key === 'PageUp') moveTo(Math.max(0, row - page), col);
    else if (row === -1) {
      if ((e.key === 'Enter' || e.key === ' ') && column) {
        if (column.id === SELECT) toggleAll();
        else if (column.getCanSort()) column.toggleSorting(undefined, e.shiftKey);
        else handled = false;
      } else handled = false;
    } else if (column?.id === SELECT && e.key === ' ') {
      const r = rows[row];
      if (r) toggleRow(r.id, row, e.shiftKey);
    } else if (e.key === 'Enter' || e.key === 'F2') {
      if (!startEdit(row, col)) {
        const r = rows[row]?.original;
        if (r && e.key === 'Enter') onRowDoubleClick?.(r.data, r.key);
      }
    } else if (e.key === ' ' && leafById.get(column?.id ?? '')?.type === 'checkbox') startEdit(row, col);
    else if (e.key === ' ' && rowSelection) {
      const r = rows[row];
      if (r) toggleRow(r.id, row, e.shiftKey);
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && column) {
      const r = rows[row]?.original;
      const def = leafById.get(column.id);
      if (r && editableFor(def, r) && def!.type !== 'checkbox') setCellValue(r.key, column.id, def!.type === 'number' || def!.type === 'date' ? null : '');
      else handled = false;
    } else if (ctrl && !e.altKey && (e.key === 'c' || e.key === 'C')) {
      // copy 이벤트가 오지 않는 브라우저(선택 글자가 없을 때의 Safari 등)를 위해 Clipboard API로 한 번 더 시도한다.
      copied.current = false;
      const text = copyText();
      setTimeout(() => {
        if (!copied.current) void navigator.clipboard?.writeText(text).then(() => setMessage('복사했습니다.'), () => undefined);
      }, 0);
      handled = false;
    } else if (e.key.length === 1 && !ctrl && !e.altKey) {
      handled = startEdit(row, col, e.key);
    } else handled = false;

    if (handled) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // 한글 입력 시작: keydown(229) 대신 조합 시작 시 편집을 연다.
  const onCompositionStart = () => {
    if (!editing && active.row >= 0) startEdit(active.row, active.col, '');
  };

  // ---------- 복사·붙여넣기 ----------
  /** 복사할 글자: 체크한 행이 있으면 그 행들(머리글 포함), 없으면 현재 칸 */
  /** 칸 하나를 복사할 글자. 엑셀 내보내기와 같은 규칙(exportValue·exportable)을 따른다. */
  const copyCell = (def: GridColumn<T>, data: T): string => {
    if (def.exportable === false) return '';
    const raw = (data as Record<string, unknown>)[def.key as string];
    if (!def.exportValue) return toClipboardText(def, raw);
    const v = def.exportValue(raw, data);
    return v == null ? '' : typeof v === 'boolean' ? (v ? 'Y' : 'N') : String(v);
  };
  const copyText = (): string => {
    const dataCols = leafColumns.filter((c) => !SPECIAL.has(c.id) && leafById.get(c.id)?.exportable !== false);
    if (rowSelection && selected.size > 0) {
      const lines: string[][] = [];
      if (copyHeaders) lines.push(dataCols.map((c) => leafById.get(c.id)!.title));
      for (const r of filteredRows) {
        if (!selected.has(r.id)) continue;
        lines.push(dataCols.map((c) => copyCell(leafById.get(c.id)!, r.original.data)));
      }
      return toTSV(lines);
    }
    const column = leafColumns[active.col];
    if (!column) return '';
    if (active.row === -1) return String(column.columnDef.header ?? '');
    const row = rows[active.row]?.original;
    if (!row) return '';
    if (column.id === NUMBER) return String(rowOffset + active.row + 1);
    if (column.id === STATUS) return row.status ? STATUS_LABEL[row.status] : '';
    if (column.id === SELECT) return '';
    return toTSV([[copyCell(leafById.get(column.id)!, row.data)]]);
  };

  const copied = useRef(false);
  const onCopy = (e: ClipboardEvent<HTMLTableElement>) => {
    if (editing || !(e.target as HTMLElement).matches('[data-col]')) return;
    e.preventDefault();
    e.clipboardData.setData('text/plain', copyText());
    copied.current = true;
    setMessage(rowSelection && selected.size > 0 ? `${selected.size}행을 복사했습니다.` : '복사했습니다.');
  };

  const onPaste = (e: ClipboardEvent<HTMLTableElement>) => {
    if (editing || !(e.target as HTMLElement).matches('[data-col]') || active.row < 0) return;
    const text = e.clipboardData.getData('text/plain');
    if (!text) return;
    e.preventDefault();
    const lines = parseTSV(text);
    let startCol = active.col;
    while (startCol < leafColumns.length && SPECIAL.has(leafColumns[startCol]!.id)) startCol++;
    const cols = leafColumns.slice(startCol).filter((c) => !SPECIAL.has(c.id));
    let next = storeRef.current;
    const changes: CellChange<T>[] = [];
    const clearedErrors: string[] = [];
    let skipped = 0;
    lines.forEach((cells, i) => {
      const target = filteredRows[rowsStart + active.row + i]?.original;
      if (!target) {
        skipped += cells.length;
        return;
      }
      const current = next.rows.find((r) => r.key === target.key)!;
      const patch: Record<string, unknown> = {};
      cells.forEach((cellText, j) => {
        const column = cols[j];
        const def = column && leafById.get(column.id);
        if (!def || !editableFor(def, current)) {
          skipped++;
          return;
        }
        const parsed = fromClipboardText(def, cellText);
        if (!parsed.ok) {
          skipped++;
          return;
        }
        const oldValue = (current.data as Record<string, unknown>)[column.id];
        if (Object.is(oldValue, parsed.value)) return;
        patch[column.id] = parsed.value;
        changes.push({ rowKey: target.key, row: current.data, columnKey: column.id, value: parsed.value, oldValue });
        clearedErrors.push(`${target.key}\u0000${column.id}`);
      });
      if (Object.keys(patch).length) next = store.updateRow(next, target.key, patch as Partial<T>);
    });
    if (changes.length) {
      setRowStore(next);
      if (clearedErrors.some((k) => errors.has(k))) {
        const map = new Map(errors);
        clearedErrors.forEach((k) => map.delete(k));
        setErrors(map);
      }
      for (const c of changes) onCellChange?.({ ...c, row: next.rows.find((r) => r.key === c.rowKey)!.data });
    }
    setMessage(
      `${changes.length}칸을 붙여 넣었습니다.` + (skipped ? ` ${skipped}칸은 편집할 수 없거나 형식이 맞지 않아 건너뛰었습니다.` : ''),
    );
  };

  // ---------- 외부 API ----------
  const validate = (): GridValidationError[] => {
    const list: GridValidationError[] = [];
    const map = new Map<string, string>();
    for (const r of sortedRows) {
      const row = r.original;
      if (row.status === 'D') continue;
      for (const col of allLeaves) {
        const key = col.key as string;
        const value = (row.data as Record<string, unknown>)[key];
        let message: string | undefined;
        if (col.required && isEmpty(value)) message = `${col.title}을(를) 입력하세요.`;
        else message = col.validator?.(value, row.data);
        if (message) {
          list.push({ rowKey: row.key, columnKey: key, title: col.title, message });
          map.set(`${row.key}\u0000${key}`, message);
        }
      }
    }
    setErrors(map);
    const first = list[0];
    if (first) api.focusCell(first.rowKey, first.columnKey);
    return list;
  };

  const exportRows = (selectedOnly: boolean) =>
    filteredRows.map((r) => r.original).filter((r) => r.status !== 'D' && (!selectedOnly || selected.has(r.key)));

  const api: DataGridRef<T> = {
    getData: () => storeRef.current.rows.filter((r) => r.status !== 'D').map((r) => r.data),
    getRows: () => storeRef.current.rows,
    getChanges: () => store.getChanges(storeRef.current),
    hasChanges: () => storeRef.current.rows.some((r) => r.status),
    addRow: (init, options) => {
      const base = { ...(newRow?.() ?? {}), ...(init ?? {}) } as T;
      const at = options?.at ?? 'start';
      const { store: next, key } = store.addRow(storeRef.current, base, at);
      setRowStore(next);
      if (options?.focus !== false) {
        table.setSorting([]);
        const firstEditable = leafColumns.find((c) => !!leafById.get(c.id)?.editable);
        pendingFocus.current = { key, col: firstEditable?.id ?? leafColumns.find((c) => !SPECIAL.has(c.id))?.id ?? '' };
      }
      return key;
    },
    deleteRows: (keys) => {
      const target = new Set(keys ?? selected);
      setRowStore(store.deleteRows(storeRef.current, target));
      if (!keys) changeSelection(new Set());
      else changeSelection(new Set([...selected].filter((k) => !target.has(k))));
    },
    restoreRows: (keys) => setRowStore(store.restoreRows(storeRef.current, new Set(keys ?? selected))),
    updateRow: (key, patch) => setRowStore(store.updateRow(storeRef.current, key, patch)),
    commit: () => {
      setRowStore(store.commit(storeRef.current));
      setErrors(new Map());
    },
    revert: () => {
      setRowStore(store.revert(storeRef.current));
      setErrors(new Map());
      setEditing(null);
    },
    getSelectedRows: () => storeRef.current.rows.filter((r) => selected.has(r.key)).map((r) => r.data),
    getSelectedKeys: () => [...selected],
    setSelectedKeys: (keys) => changeSelection(new Set(keys)),
    validate,
    focusCell: (key, columnKey) => focusRow(key, columnKey),
    setPage: (p) => changePage(p),
    setFilters: (next) => {
      applyFilters({ ...next });
      setFilterSeq((n) => n + 1);
    },
    clearFilters,
    resetColumnState,
    exportExcel: async (options?: ExcelExportOptions) => {
      const dataCols = leafColumns.filter((c) => !SPECIAL.has(c.id) && leafById.get(c.id)?.exportable !== false);
      const ids = new Set(dataCols.map((c) => c.id));
      // 다단 헤더: 헤더 줄마다 열 제목을 채우고 병합 범위를 만든다.
      const header: string[][] = [];
      const merges: string[] = [];
      headerGroups.forEach((group, gi) => {
        const line: string[] = [];
        for (const h of group.headers) {
          const leafs = leafHeaders(h).filter((l) => ids.has(l.column.id));
          if (!leafs.length) continue;
          const title = String(h.column.columnDef.header ?? '');
          const start = line.length;
          for (let i = 0; i < leafs.length; i++) line.push(title);
          if (h.rowSpan === 0) continue;
          const span = Math.max(1, h.rowSpan);
          if (leafs.length > 1 || span > 1) merges.push(`${columnName(start)}${gi + 1}:${columnName(start + leafs.length - 1)}${gi + span}`);
        }
        header.push(line);
      });
      const body: XlsxValue[][] = exportRows(options?.selectedOnly ?? false).map((r) =>
        dataCols.map((c) => {
          const def = leafById.get(c.id)!;
          const raw = (r.data as Record<string, unknown>)[c.id];
          const v = def.exportValue ? def.exportValue(raw, r.data) : raw;
          if (v == null) return null;
          if (def.exportValue) return typeof v === 'string' ? v : (v as XlsxValue);
          if (def.type === 'number') return typeof v === 'number' ? v : Number(v);
          if (def.type === 'date') return parseDate(String(v)) ? { date: parseDate(String(v))! } : String(v);
          if (def.type === 'checkbox') return !!v;
          return formatValue(def, v, dateFormat);
        }),
      );
      const bytes = await writeXlsx({
        name: options?.sheetName ?? 'Sheet1',
        header,
        merges,
        rows: body,
        columns: dataCols.map((c) => {
          const def = leafById.get(c.id)!;
          return {
            width: c.getSize(),
            ...(def.type === 'number' ? { precision: def.precision ?? 0 } : {}),
            ...(def.type === 'date' ? { dateFormat: dateFormat.toLowerCase() } : {}),
          };
        }),
      });
      downloadBytes(bytes, options?.fileName ?? 'data');
    },
    importExcel: async (file: Blob, options?: ExcelImportOptions) => {
      const sheet = await readXlsx(await file.arrayBuffer());
      // 열 제목과 같은 칸이 가장 많은 줄을 머리글로 본다.
      const titles = new Map(allLeaves.map((c) => [c.title.trim(), c]));
      let headerIdx = 0;
      let best = -1;
      sheet.slice(0, 5).forEach((line, i) => {
        const hits = line.filter((v) => typeof v === 'string' && titles.has(v.trim())).length;
        if (hits > best) {
          best = hits;
          headerIdx = i;
        }
      });
      if (best <= 0) throw new Error('엑셀 머리글이 그리드 열 제목과 맞지 않습니다.');
      const map = (sheet[headerIdx] ?? []).map((v) => (typeof v === 'string' ? titles.get(v.trim()) : undefined));
      const imported = sheet
        .slice(headerIdx + 1)
        .filter((line) => line.some((v) => v !== null && v !== ''))
        .map((line) => {
          const obj: Record<string, unknown> = { ...(newRow?.() ?? {}) };
          map.forEach((col, i) => {
            if (!col) return;
            let v: unknown = line[i] ?? null;
            if (col.type === 'number' && typeof v === 'string') v = Number(v.replace(/,/g, ''));
            if (col.type === 'date' && typeof v === 'number') v = fromSerial(v);
            else if (col.type === 'date' && typeof v === 'string') v = parseDate(v) ?? v;
            if (col.type === 'select' && typeof v === 'string') v = col.options?.find((o) => o.label === v || o.value === v)?.value ?? v;
            if (col.type === 'checkbox') v = v === true || v === 'Y' || v === '예' || v === 1;
            obj[col.key as string] = v;
          });
          return obj as T;
        });
      let next = storeRef.current;
      if (options?.mode === 'replace') next = store.deleteRows(next, new Set(next.rows.map((r) => r.key)));
      for (const d of imported) next = store.addRow(next, d, 'end').store;
      setRowStore(next);
      return imported.length;
    },
  };
  useImperativeHandle(ref, () => api);

  // ---------- 그리기 ----------
  const pinStyle = (column: Col<T>, extra?: CSSProperties): CSSProperties => {
    const pinned = column.getIsPinned();
    if (pinned === 'start') return { ...extra, position: 'sticky', left: column.getStart('start') };
    if (pinned === 'end') return { ...extra, position: 'sticky', right: column.getAfter('end') };
    return extra ?? {};
  };
  const pinClass = (id: string, pinned: false | string) =>
    [pinned && styles.pinned, id === lastStart && styles.pinEdgeStart, id === firstEnd && styles.pinEdgeEnd].filter(Boolean).join(' ');

  const headerRows = headerGroups.length;
  const tabbableHeader = active.row === -1 || !visible.includes(active.row);

  const renderHeader = (h: Hdr<T>, gi: number) => {
    if (h.rowSpan === 0) return null;
    const column = h.column;
    const leafs = leafHeaders(h);
    const first = leafs[0]!.column;
    const last = leafs[leafs.length - 1]!.column;
    const pinned = first.getIsPinned();
    const leaf = isLeaf(column);
    const ci = leaf ? colIndex.get(column.id) : undefined;
    const def = leafById.get(column.id);
    const sorted = column.getIsSorted();
    const canSort = leaf && column.getCanSort();
    const isActive = ci !== undefined && active.row === -1 && active.col === ci;
    const top = `calc(var(--kb-size-grid-header-height) * ${gi})`;
    const style: CSSProperties =
      pinned === 'start'
        ? { position: 'sticky', top, left: first.getStart('start') }
        : pinned === 'end'
          ? { position: 'sticky', top, right: last.getAfter('end') }
          : { top };

    let content: ReactNode = String(column.columnDef.header ?? '');
    if (column.id === SELECT) {
      content = (
        <input
          type="checkbox"
          className={styles.check}
          tabIndex={-1}
          aria-label="전체 행 선택"
          checked={allSelected}
          ref={(el) => {
            if (el) el.indeterminate = someSelected;
          }}
          onChange={toggleAll}
        />
      );
    }

    return (
      <th
        key={h.id}
        colSpan={h.colSpan}
        rowSpan={Math.max(1, h.rowSpan)}
        scope={leaf ? 'col' : 'colgroup'}
        className={[styles.th, leaf ? styles.leafTh : styles.groupTh, pinClass(last.id, pinned), isActive && styles.activeCell]
          .filter(Boolean)
          .join(' ')}
        style={style}
        aria-sort={canSort ? (sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none') : undefined}
        aria-colindex={ci !== undefined ? ci + 1 : undefined}
        {...(ci !== undefined ? { 'data-row': -1, 'data-col': ci, tabIndex: tabbableHeader && active.col === ci ? 0 : -1 } : {})}
        onMouseDown={() => ci !== undefined && setActive({ row: -1, col: ci })}
      >
        <span
          className={[styles.thInner, canSort && styles.sortable].filter(Boolean).join(' ')}
          onClick={(e) => {
            if (!canSort || column.getIsResizing()) return;
            column.toggleSorting(undefined, e.shiftKey);
          }}
        >
          <span className={styles.thText}>
            {content}
            {def?.required && (
              <>
                <span className={styles.required} aria-hidden="true">
                  *
                </span>
                <span className={styles.srOnly}>(필수)</span>
              </>
            )}
          </span>
          {canSort && (
            <svg className={[styles.sortIcon, sorted && styles.sortActive].filter(Boolean).join(' ')} width="8" height="12" viewBox="0 0 8 12" aria-hidden="true" focusable="false">
              <path d="M4 1 7 5H1z" opacity={sorted === 'desc' ? 0.25 : 1} />
              <path d="M4 11 1 7h6z" opacity={sorted === 'asc' ? 0.25 : 1} />
            </svg>
          )}
        </span>
        {leaf && column.getCanResize() && (
          <span
            className={[styles.resizer, column.getIsResizing() && styles.resizing].filter(Boolean).join(' ')}
            aria-hidden="true"
            onMouseDown={(e) => {
              e.stopPropagation();
              h.getResizeHandler()(e);
            }}
            onTouchStart={(e) => h.getResizeHandler()(e)}
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={() => column.resetSize()}
          />
        )}
      </th>
    );
  };

  const renderCell = (rowIdx: number, column: Col<T>, ci: number) => {
    const r = rows[rowIdx]!;
    const row = r.original;
    const id = column.id;
    const isActive = active.row === rowIdx && active.col === ci;
    const pinned = column.getIsPinned();
    const def = leafById.get(id);
    const errorKey = `${row.key}\u0000${id}`;
    const error = errors.get(errorKey);
    const isEditing = editing?.rowKey === row.key && editing.colId === id;
    const align = def ? defaultAlign(def) : 'center';
    const editable = def ? editableFor(def, row) : false;

    let content: ReactNode;
    if (id === SELECT) {
      content = (
        <input
          type="checkbox"
          className={styles.check}
          tabIndex={-1}
          aria-label={`${rowOffset + rowIdx + 1}행 선택`}
          checked={selected.has(row.key)}
          onChange={() => undefined}
          onClick={(e) => {
            e.stopPropagation();
            toggleRow(row.key, rowIdx, e.shiftKey);
            setActive({ row: rowIdx, col: ci });
          }}
        />
      );
    } else if (id === NUMBER) {
      content = rowOffset + rowIdx + 1;
    } else if (id === STATUS) {
      content = row.status ? <span className={styles[`status${row.status}`]}>{STATUS_LABEL[row.status]}</span> : null;
    } else if (isEditing && def) {
      content = (
        <CellEditor
          column={def as GridColumn<never>}
          value={(row.data as Record<string, unknown>)[id]}
          label={def.title}
          dateFormat={dateFormat}
          {...(editing.initialText !== undefined ? { initialText: editing.initialText } : {})}
          onCommit={(v, move) => finishEdit(v, move, true)}
          onCancel={() => finishEdit(undefined, null, false)}
        />
      );
    } else if (def?.type === 'checkbox') {
      const v = !!(row.data as Record<string, unknown>)[id];
      content = (
        <input
          type="checkbox"
          className={styles.check}
          tabIndex={-1}
          aria-label={def.title}
          checked={v}
          disabled={!editable}
          onChange={() => setCellValue(row.key, id, !v)}
        />
      );
    } else if (def) {
      const value = (row.data as Record<string, unknown>)[id];
      content = def.render ? def.render(value, row.data) : formatValue(def, value, dateFormat);
    }

    return (
      <td
        key={id}
        className={[
          styles.td,
          styles[`align-${align}`],
          pinClass(id, pinned),
          SPECIAL.has(id) && styles.special,
          isActive && styles.activeCell,
          isEditing && styles.editing,
          error && styles.invalid,
          editable && styles.editable,
        ]
          .filter(Boolean)
          .join(' ')}
        style={pinStyle(column)}
        data-row={rowIdx}
        data-col={ci}
        tabIndex={isActive && !tabbableHeader && !isEditing ? 0 : -1}
        aria-colindex={ci + 1}
        aria-readonly={def && !editable ? true : undefined}
        aria-invalid={error ? true : undefined}
        title={error}
        onMouseDown={() => {
          if (!isEditing) setActive({ row: rowIdx, col: ci });
        }}
        onDoubleClick={() => {
          if (!startEdit(rowIdx, ci)) onRowDoubleClick?.(row.data, row.key);
        }}
      >
        {isEditing ? content : <span className={styles.cellText}>{content}</span>}
        {error && <span className={styles.srOnly}>(오류: {error})</span>}
      </td>
    );
  };

  const summaryLabel = typeof summary === 'string' ? summary : '합계';
  const specialCount = leafColumns.filter((c) => SPECIAL.has(c.id)).length;

  const renderFooter = () => {
    const live = filteredLive.map((r) => r.data);
    const cells: ReactNode[] = [];
    let labelPlaced = false;
    if (specialCount > 0) {
      const first = leafColumns[0]!;
      cells.push(
        <td key="label" colSpan={specialCount} className={[styles.td, styles.footTd, styles.special, pinClass(leafColumns[specialCount - 1]!.id, 'start')].join(' ')} style={pinStyle(first)}>
          {summaryLabel}
        </td>,
      );
      labelPlaced = true;
    }
    leafColumns.slice(specialCount).forEach((column) => {
      const def = leafById.get(column.id);
      let content: ReactNode = null;
      if (def?.summary) {
        if (typeof def.summary === 'function') content = def.summary(live);
        else {
          const n = summarize(def.summary, live.map((d) => (d as Record<string, unknown>)[column.id]));
          content = n === null ? '' : formatNumber(n, def.summary === 'count' ? 0 : def.summary === 'avg' ? Math.max(def.precision ?? 0, 1) : (def.precision ?? 0));
        }
      } else if (!labelPlaced) {
        content = summaryLabel;
        labelPlaced = true;
      }
      cells.push(
        <td
          key={column.id}
          className={[styles.td, styles.footTd, def?.summary ? styles['align-right'] : '', pinClass(column.id, column.getIsPinned())].join(' ')}
          style={pinStyle(column)}
        >
          {content}
        </td>,
      );
    });
    return cells;
  };

  const totalWidth = table.getTotalSize();
  const filterRows = showFilterRow ? 1 : 0;
  const filterTop = `calc(var(--kb-size-grid-header-height) * ${headerRows})`;

  const renderFilterRow = () => {
    const cells: ReactNode[] = [];
    if (specialCount > 0) {
      const first = leafColumns[0]!;
      cells.push(
        <td
          key="clear"
          colSpan={specialCount}
          className={[styles.filterTd, styles.special, pinClass(leafColumns[specialCount - 1]!.id, 'start')].join(' ')}
          style={pinStyle(first, { top: filterTop })}
        >
          {activeFilters.length > 0 && (
            <button type="button" className={styles.filterClear} aria-label="필터 모두 지우기" title="필터 모두 지우기" onClick={clearFilters}>
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
                <path d="M2 2l6 6M8 2 2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </td>,
      );
    }
    leafColumns.slice(specialCount).forEach((column, i) => {
      const def = leafById.get(column.id)!;
      const ci = specialCount + i;
      cells.push(
        <td key={column.id} className={[styles.filterTd, pinClass(column.id, column.getIsPinned())].join(' ')} style={pinStyle(column, { top: filterTop })}>
          {(def.filterable ?? filterable) && (
            <FilterInput
              key={`${column.id}-${filterSeq}`}
              column={def}
              value={filters[column.id] ?? ''}
              onChange={(v) => applyFilters({ ...filters, [column.id]: v })}
              onExit={() => moveTo(0, ci)}
            />
          )}
        </td>,
      );
    });
    return cells;
  };

  return (
    <div
      className={[styles.root, className].filter(Boolean).join(' ')}
      style={{ ...style, height }}
    >
      {columnSettings && (
        <div className={styles.toolbar}>
          {activeFilters.length > 0 && (
            <button type="button" className={styles.toolButton} onClick={clearFilters}>
              필터 지우기
            </button>
          )}
          <ColumnSettings columns={orderedColumns} hidden={hidden} onToggle={toggleColumn} onMove={moveColumn} onReset={resetColumnState} />
        </div>
      )}
      <div
        ref={scrollRef}
        className={styles.scroll}
        style={{
          scrollPaddingTop: scrollPad.top,
          scrollPaddingBottom: scrollPad.bottom,
          scrollPaddingLeft: table.getStartTotalSize(),
          scrollPaddingRight: table.getEndTotalSize(),
        }}
      >
        <table
          ref={gridRef}
          role="grid"
          className={styles.table}
          style={{ width: totalWidth }}
          aria-label={props['aria-label']}
          aria-labelledby={props['aria-labelledby']}
          aria-rowcount={headerRows + filterRows + rows.length + (summary ? 1 : 0)}
          aria-colcount={leafColumns.length}
          aria-multiselectable={rowSelection || undefined}
          aria-busy={loading || undefined}
          onKeyDown={onKeyDown}
          onCompositionStart={onCompositionStart}
          onCopy={onCopy}
          onPaste={onPaste}
        >
          <colgroup>
            {leafColumns.map((c) => (
              <col key={c.id} style={{ width: c.getSize() }} />
            ))}
          </colgroup>
          <thead>
            {headerGroups.map((g, gi) => (
              <tr key={g.id} aria-rowindex={gi + 1}>
                {g.headers.map((h) => renderHeader(h, gi))}
              </tr>
            ))}
            {showFilterRow && (
              <tr aria-rowindex={headerRows + 1} className={styles.filterRow}>
                {renderFilterRow()}
              </tr>
            )}
          </thead>
          <tbody>
            {padTop > 0 && (
              <tr role="presentation" aria-hidden="true">
                <td colSpan={leafColumns.length} style={{ height: padTop, padding: 0, border: 0 }} />
              </tr>
            )}
            {rows.length === 0 && !loading && (
              <tr>
                <td colSpan={leafColumns.length} className={styles.empty}>
                  {activeFilters.length && rowStore.rows.length ? '조건에 맞는 행이 없습니다.' : emptyText}
                </td>
              </tr>
            )}
            {visible.map((rowIdx) => {
              const r = rows[rowIdx]!;
              const status = r.original.status;
              return (
                <tr
                  key={r.id}
                  ref={virtual ? virtualizer.measureElement : undefined}
                  data-index={rowIdx}
                  aria-rowindex={headerRows + filterRows + rowIdx + 1}
                  aria-selected={rowSelection ? selected.has(r.id) : undefined}
                  className={[
                    styles.tr,
                    rowIdx % 2 === 1 && styles.striped,
                    selected.has(r.id) && styles.selected,
                    active.row === rowIdx && styles.activeRow,
                    status === 'D' && styles.deleted,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {leafColumns.map((c, ci) => renderCell(rowIdx, c, ci))}
                </tr>
              );
            })}
            {padBottom > 0 && (
              <tr role="presentation" aria-hidden="true">
                <td colSpan={leafColumns.length} style={{ height: padBottom, padding: 0, border: 0 }} />
              </tr>
            )}
          </tbody>
          {summary && rows.length > 0 && (
            <tfoot>
              <tr aria-rowindex={headerRows + filterRows + rows.length + 1} className={styles.footRow}>
                {renderFooter()}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {loading && (
        <div className={styles.loading} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          조회 중…
        </div>
      )}
      {pg && (
        <div className={styles.pager}>
          <Pagination
            size="small"
            current={page}
            pageSize={pageSize}
            total={totalCount}
            onChange={changePage}
            showTotal={pg.showTotal ?? true}
            showSizeChanger={pg.showSizeChanger ?? true}
            pageSizeOptions={pg.pageSizeOptions ?? [20, 50, 100]}
            {...(pg.showQuickJumper !== undefined ? { showQuickJumper: pg.showQuickJumper } : {})}
            aria-label={props['aria-label'] ? `${props['aria-label']} 페이지 이동` : '페이지 이동'}
          />
        </div>
      )}
      <div className={styles.srOnly} role="status" aria-live="polite">
        {rowStore.rows.length
          ? activeFilters.length
            ? `${filteredLive.length}건 (전체 ${liveRows.length}건)`
            : serverPaging
              ? `${rows.length}건 (전체 ${totalCount}건)`
              : `${liveRows.length}건`
          : ''}
      </div>
      <div className={styles.srOnly} role="status" aria-live="polite">
        {message}
      </div>
    </div>
  );
}

/**
 * 업무용 그리드. 다단 헤더·열 고정·너비 조절·정렬·행 체크·행 상태(신규·수정·삭제)·셀 편집·합계·가상 스크롤·엑셀 입출력을 지원한다.
 *
 * 저장할 때는 `ref.current.getChanges()`로 변경 행만 꺼내 서버로 보내고, 저장이 끝나면 `commit()`을 호출한다.
 */
export const DataGrid = forwardRef(DataGridInner) as <T>(
  props: DataGridProps<T> & { ref?: Ref<DataGridRef<T>> },
) => ReactElement;
(DataGrid as unknown as { displayName: string }).displayName = 'DataGrid';

