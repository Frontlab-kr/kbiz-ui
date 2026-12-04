import type { GridColumn } from './types';

/** 열 설정(순서·숨김·너비). `stateKey`를 주면 localStorage에 저장한다. */
export interface ColumnState {
  /** 맨 위 단계 열(묶음 포함)의 순서 */
  order: string[];
  /** 숨긴 열 키 */
  hidden: string[];
  /** 열 키별 너비(px) */
  widths: Record<string, number>;
}

/** 맨 위 단계 열의 식별자. 잎 열은 key, 묶음은 제목. */
export function topId<T>(col: GridColumn<T>): string {
  return col.key ?? `group:${col.title}`;
}

export function leafKeys<T>(col: GridColumn<T>): string[] {
  if (col.children?.length) return col.children.flatMap((c) => leafKeys(c));
  return col.key ? [col.key] : [];
}

/** 저장된 순서대로 맨 위 단계 열을 늘어놓는다. 저장에 없는 열은 원래 자리 순서대로 뒤에 붙인다. */
export function applyOrder<T>(columns: GridColumn<T>[], order: readonly string[]): GridColumn<T>[] {
  if (!order.length) return columns;
  const rank = new Map(order.map((id, i) => [id, i]));
  return columns
    .map((c, i) => ({ c, i, r: rank.get(topId(c)) }))
    .sort((a, b) => (a.r ?? Infinity) - (b.r ?? Infinity) || a.i - b.i)
    .map((x) => x.c);
}

/** 숨긴 열을 뺀다. 묶음의 하위 열이 모두 숨겨지면 묶음도 뺀다. */
export function applyVisibility<T>(columns: GridColumn<T>[], hidden: ReadonlySet<string>): GridColumn<T>[] {
  if (!hidden.size) return columns;
  const out: GridColumn<T>[] = [];
  for (const c of columns) {
    if (c.children?.length) {
      const children = applyVisibility(c.children, hidden);
      if (children.length) out.push({ ...c, children });
    } else if (!c.key || !hidden.has(c.key)) out.push(c);
  }
  return out;
}

const STORAGE_PREFIX = 'kb-grid:';

export function loadColumnState(stateKey: string | undefined): ColumnState | null {
  if (!stateKey || typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + stateKey);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<ColumnState>;
    return {
      order: Array.isArray(v.order) ? v.order.filter((x): x is string => typeof x === 'string') : [],
      hidden: Array.isArray(v.hidden) ? v.hidden.filter((x): x is string => typeof x === 'string') : [],
      widths: v.widths && typeof v.widths === 'object' ? Object.fromEntries(Object.entries(v.widths).filter(([, w]) => typeof w === 'number' && w > 0)) : {},
    };
  } catch {
    return null;
  }
}

export function saveColumnState(stateKey: string | undefined, state: ColumnState): void {
  if (!stateKey || typeof localStorage === 'undefined') return;
  try {
    if (!state.order.length && !state.hidden.length && !Object.keys(state.widths).length) localStorage.removeItem(STORAGE_PREFIX + stateKey);
    else localStorage.setItem(STORAGE_PREFIX + stateKey, JSON.stringify(state));
  } catch {
    // 저장 공간이 없거나 막혀 있으면 저장하지 않는다.
  }
}
