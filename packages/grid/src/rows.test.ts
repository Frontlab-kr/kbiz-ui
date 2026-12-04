import { describe, expect, it } from 'vitest';
import * as s from './rows';

type R = { id: string; name: string; amt: number };
const data: R[] = [
  { id: 'a', name: '한빛', amt: 100 },
  { id: 'b', name: '대성', amt: 200 },
];
const make = () => s.createStore(data, (r) => r.id);

describe('행 상태', () => {
  it('값을 바꾸면 수정(U), 원래대로 돌리면 상태가 지워진다', () => {
    let st = s.updateRow(make(), 'a', { amt: 150 });
    expect(st.rows[0]?.status).toBe('U');
    st = s.updateRow(st, 'a', { amt: 100 });
    expect(st.rows[0]?.status).toBeUndefined();
  });

  it('신규 행은 수정해도 신규(I)', () => {
    let { store: st, key } = s.addRow(make(), { id: '', name: '', amt: 0 }, 'start');
    st = s.updateRow(st, key, { name: '새 거래처' });
    expect(st.rows[0]).toMatchObject({ key: 'new-1', status: 'I', data: { name: '새 거래처' } });
  });

  it('삭제: 신규 행은 빠지고 기존 행은 D', () => {
    const { store: added, key } = s.addRow(make(), { id: '', name: 'x', amt: 0 }, 'end');
    const st = s.deleteRows(added, new Set([key, 'b']));
    expect(st.rows.map((r) => [r.key, r.status])).toEqual([
      ['a', undefined],
      ['b', 'D'],
    ]);
    expect(s.restoreRows(st, new Set(['b'])).rows[1]?.status).toBeUndefined();
  });

  it('변경 행 추출 · 저장 완료 · 취소', () => {
    let st = s.updateRow(make(), 'a', { amt: 1 });
    st = s.addRow(st, { id: 'c', name: '신규', amt: 3 }, 'end').store;
    st = s.deleteRows(st, new Set(['b']));
    expect(s.getChanges(st)).toEqual({
      created: [{ id: 'c', name: '신규', amt: 3 }],
      updated: [{ id: 'a', name: '한빛', amt: 1 }],
      deleted: [{ id: 'b', name: '대성', amt: 200 }],
    });
    const committed = s.commit(st);
    expect(committed.rows.map((r) => r.status)).toEqual([undefined, undefined]);
    expect(s.getChanges(committed)).toEqual({ created: [], updated: [], deleted: [] });
    expect(s.revert(st).rows.map((r) => r.data)).toEqual(data);
  });
});
