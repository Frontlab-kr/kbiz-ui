import type { GridChanges, GridRow, RowStatus } from './types';

/** 그리드 작업 사본. 원본과 비교해 행 상태를 계산한다. */
export interface RowStore<T> {
  rows: GridRow<T>[];
  /** 키별 원본 데이터(기존 행만) */
  originals: Map<string, T>;
  seq: number;
}

export function createStore<T>(data: readonly T[], getKey: (row: T, index: number) => string): RowStore<T> {
  const originals = new Map<string, T>();
  const rows = data.map((d, i) => {
    const key = getKey(d, i);
    originals.set(key, d);
    return { key, data: d };
  });
  return { rows, originals, seq: 0 };
}

function shallowEqual(a: object, b: object): boolean {
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.is((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}

/** 행 값을 바꾸고 상태를 다시 계산한다. 원본과 같아지면 상태를 지운다. */
export function updateRow<T>(store: RowStore<T>, key: string, patch: Partial<T>): RowStore<T> {
  const rows = store.rows.map((r) => {
    if (r.key !== key) return r;
    const data = { ...r.data, ...patch };
    if (r.status === 'I' || r.status === 'D') return { ...r, data };
    const original = store.originals.get(key);
    const status: RowStatus | undefined = original && shallowEqual(original as object, data as object) ? undefined : 'U';
    return { key, data, status };
  });
  return { ...store, rows };
}

export function addRow<T>(store: RowStore<T>, data: T, at: 'start' | 'end'): { store: RowStore<T>; key: string } {
  const seq = store.seq + 1;
  const key = `new-${seq}`;
  const row: GridRow<T> = { key, data, status: 'I' };
  const rows = at === 'start' ? [row, ...store.rows] : [...store.rows, row];
  return { store: { ...store, rows, seq }, key };
}

/** 신규 행은 빼고, 기존 행은 삭제(D)로 표시한다. */
export function deleteRows<T>(store: RowStore<T>, keys: ReadonlySet<string>): RowStore<T> {
  const rows: GridRow<T>[] = [];
  for (const r of store.rows) {
    if (!keys.has(r.key)) rows.push(r);
    else if (r.status !== 'I') rows.push({ ...r, status: 'D' });
  }
  return { ...store, rows };
}

/** 삭제 표시를 되돌린다. 값이 원본과 다르면 수정(U)으로 돌아간다. */
export function restoreRows<T>(store: RowStore<T>, keys: ReadonlySet<string>): RowStore<T> {
  const rows = store.rows.map((r) => {
    if (!keys.has(r.key) || r.status !== 'D') return r;
    const original = store.originals.get(r.key);
    const status: RowStatus | undefined = original && shallowEqual(original as object, r.data as object) ? undefined : 'U';
    return { key: r.key, data: r.data, status };
  });
  return { ...store, rows };
}

export function getChanges<T>(store: RowStore<T>): GridChanges<T> {
  const changes: GridChanges<T> = { created: [], updated: [], deleted: [] };
  for (const r of store.rows) {
    if (r.status === 'I') changes.created.push(r.data);
    else if (r.status === 'U') changes.updated.push(r.data);
    else if (r.status === 'D') changes.deleted.push(store.originals.get(r.key) ?? r.data);
  }
  return changes;
}

/** 저장 완료. 삭제 행을 빼고 현재 값을 원본으로 삼는다. */
export function commit<T>(store: RowStore<T>): RowStore<T> {
  const originals = new Map<string, T>();
  const rows: GridRow<T>[] = [];
  for (const r of store.rows) {
    if (r.status === 'D') continue;
    originals.set(r.key, r.data);
    rows.push({ key: r.key, data: r.data });
  }
  return { rows, originals, seq: store.seq };
}

/** 변경 취소. 원본 순서·값으로 되돌린다. */
export function revert<T>(store: RowStore<T>): RowStore<T> {
  const rows = [...store.originals].map(([key, data]) => ({ key, data }));
  return { ...store, rows };
}
