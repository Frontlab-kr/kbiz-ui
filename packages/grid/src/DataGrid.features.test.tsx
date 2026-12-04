import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../test/axe';
import { parseTSV, toTSV } from './clipboard';
import { applyOrder, applyVisibility } from './columnState';
import { DataGrid, type DataGridProps } from './DataGrid';
import type { DataGridRef, GridColumn } from './types';

type Item = { id: string; name: string; kind: string; amount: number; since: string; active: boolean };

const kinds = [
  { value: 'B', label: '매입' },
  { value: 'S', label: '매출' },
];

const make = (n: number): Item[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `R${String(i + 1).padStart(3, '0')}`,
    name: i % 3 === 0 ? `한빛${i + 1}` : `대성${i + 1}`,
    kind: i % 2 === 0 ? 'B' : 'S',
    amount: (i + 1) * 1000,
    since: `2026-${String((i % 12) + 1).padStart(2, '0')}-01`,
    active: i % 4 !== 0,
  }));

const columns: GridColumn<Item>[] = [
  { key: 'id', title: '코드', width: 80 },
  { key: 'name', title: '이름', editable: true, required: true },
  { key: 'kind', title: '구분', type: 'select', options: kinds, editable: true },
  { key: 'amount', title: '금액', type: 'number', editable: true, summary: 'sum' },
  { key: 'since', title: '등록일', type: 'date', editable: true },
  { key: 'active', title: '사용', type: 'checkbox', editable: true },
];

function setup(props: Partial<DataGridProps<Item>> = {}, data = make(45)) {
  const ref = createRef<DataGridRef<Item>>();
  const utils = render(<DataGrid ref={ref} aria-label="목록" columns={columns} data={data} rowKey="id" rowNumber {...props} />);
  const grid = () => screen.getByRole('grid', { name: '목록' });
  return { ...utils, ref, grid, user: userEvent.setup() };
}

const bodyRows = (grid: HTMLElement) => within(grid).getAllByRole('row').filter((r) => r.closest('tbody') && !r.getAttribute('aria-hidden'));
const cell = (grid: HTMLElement, row: number, col: number) => grid.querySelector<HTMLElement>(`[data-row="${row}"][data-col="${col}"]`)!;

afterEach(() => localStorage.clear());

describe('페이지 나누기', () => {
  it('클라이언트 모드: 화면에서 나누고, 행 번호는 이어지며, 정렬은 전체에 적용된다', async () => {
    const { grid, user } = setup({ pagination: { defaultPageSize: 20 } });
    expect(bodyRows(grid())).toHaveLength(20);
    expect(screen.getByText('총 45건')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '다음 페이지' }));
    expect(bodyRows(grid())).toHaveLength(20);
    expect(cell(grid(), 0, 0)).toHaveTextContent('21');
    expect(cell(grid(), 0, 2)).toHaveTextContent('R021');
    await user.click(screen.getByRole('button', { name: '3 페이지' }));
    expect(bodyRows(grid())).toHaveLength(5);

    // 금액 내림차순 정렬 → 1페이지 첫 행이 전체 최댓값
    await user.click(screen.getByRole('button', { name: '1 페이지' }));
    const th = within(grid()).getByRole('columnheader', { name: '금액' });
    await user.click(within(th).getByText('금액'));
    await user.click(within(th).getByText('금액'));
    expect(cell(grid(), 0, 2)).toHaveTextContent('R045');
  });

  it('다른 페이지의 변경도 getChanges에 들어가고, 합계는 전체 행 기준이다', () => {
    const { ref, grid } = setup({ pagination: { defaultPageSize: 20 }, summary: true });
    act(() => ref.current!.updateRow('R040', { name: '바뀜' }));
    expect(ref.current!.getChanges().updated.map((r) => r.id)).toEqual(['R040']);
    // 1000 + 2000 + … + 45000
    expect(within(grid()).getByText((45 * 46 * 1000 / 2).toLocaleString('ko-KR'))).toBeInTheDocument();
  });

  it('validate는 모든 페이지를 검사하고 오류 행이 있는 페이지로 옮긴다', () => {
    const data = make(45);
    data[30]!.name = '';
    const { ref, grid } = setup({ pagination: { defaultPageSize: 20 } }, data);
    let errors: ReturnType<DataGridRef<Item>['validate']> = [];
    act(() => {
      errors = ref.current!.validate();
    });
    expect(errors.map((e) => e.rowKey)).toEqual(['R031']);
    expect(screen.getByRole('button', { name: '2 페이지' })).toHaveAttribute('aria-current', 'page');
    expect(cell(grid(), 10, 3)).toHaveFocus();
  });

  it('addRow(끝)은 마지막 페이지로 옮겨 새 행에 포커스한다', () => {
    const { ref, grid } = setup({ pagination: { defaultPageSize: 20 } });
    act(() => {
      ref.current!.addRow({ id: 'NEW' }, { at: 'end' });
    });
    expect(screen.getByRole('button', { name: '3 페이지' })).toHaveAttribute('aria-current', 'page');
    expect(cell(grid(), 5, 3)).toHaveFocus();
  });

  it('서버 모드: 현재 페이지 데이터만 받고 onChange로 다시 조회한다', async () => {
    const all = make(95);
    function Server() {
      const [page, setPage] = useState({ current: 1, size: 20 });
      const data = all.slice((page.current - 1) * page.size, page.current * page.size);
      return (
        <DataGrid
          aria-label="목록"
          columns={columns}
          data={data}
          rowKey="id"
          rowNumber
          pagination={{ current: page.current, pageSize: page.size, total: all.length, onChange: (c, size) => setPage({ current: c, size }) }}
        />
      );
    }
    render(<Server />);
    const user = userEvent.setup();
    const grid = () => screen.getByRole('grid', { name: '목록' });
    expect(screen.getByText('총 95건')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '마지막 페이지' }));
    expect(bodyRows(grid())).toHaveLength(15);
    expect(cell(grid(), 0, 0)).toHaveTextContent('81');
    await user.selectOptions(screen.getByRole('combobox', { name: '페이지당 건수' }), '50');
    expect(screen.getByRole('button', { name: '2 페이지' })).toHaveAttribute('aria-current', 'page');
  });

  it('페이지 안에서도 가상 스크롤이 동작한다', () => {
    const { grid } = setup({ pagination: { defaultPageSize: 500 }, virtualThreshold: 50 }, make(1200));
    expect(bodyRows(grid()).length).toBeLessThan(100);
  });
});

describe('필터', () => {
  it('글자는 포함 검색, 선택은 값으로 거른다. 건수를 알린다', async () => {
    const { grid, user } = setup({ filterable: true }, make(12));
    await user.type(screen.getByRole('searchbox', { name: '이름 필터' }), '한빛');
    expect(bodyRows(grid())).toHaveLength(4);
    await user.selectOptions(screen.getByRole('combobox', { name: '구분 필터' }), 'B');
    expect(bodyRows(grid()).map((r) => r.textContent)).toEqual(expect.arrayContaining([expect.stringContaining('한빛1')]));
    expect(bodyRows(grid())).toHaveLength(2);
    expect(screen.getByText('2건 (전체 12건)')).toBeInTheDocument();
  });

  it('숫자·날짜는 구분자 없이 쳐도 찾는다', async () => {
    const { grid, user } = setup({ filterable: true }, make(12));
    await user.type(screen.getByRole('searchbox', { name: '등록일 필터' }), '202603');
    expect(bodyRows(grid())).toHaveLength(1);
    await user.clear(screen.getByRole('searchbox', { name: '등록일 필터' }));
    await user.type(screen.getByRole('searchbox', { name: '금액 필터' }), '12,000');
    expect(bodyRows(grid())).toHaveLength(1);
  });

  it('한글 조합 중에는 거르지 않고 조합이 끝나면 거른다', () => {
    const { grid } = setup({ filterable: true }, make(12));
    const input = screen.getByRole('searchbox', { name: '이름 필터' });
    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: '한' } });
    expect(bodyRows(grid())).toHaveLength(12);
    fireEvent.compositionEnd(input, { data: '한' });
    expect(bodyRows(grid())).toHaveLength(4);
  });

  it('새 행은 필터에 걸리지 않고, 걸러진 행의 변경도 유지된다. 지우기 버튼', async () => {
    const { ref, grid, user } = setup({ filterable: true, rowSelection: true }, make(12));
    act(() => ref.current!.updateRow('R002', { amount: 1 }));
    await user.type(screen.getByRole('searchbox', { name: '이름 필터' }), '한빛');
    act(() => {
      ref.current!.addRow({ id: 'NEW', name: '' });
    });
    expect(bodyRows(grid())).toHaveLength(5);
    expect(ref.current!.getChanges().updated.map((r) => r.id)).toEqual(['R002']);
    await user.click(screen.getByRole('button', { name: '필터 모두 지우기' }));
    expect(bodyRows(grid())).toHaveLength(13);
    expect(screen.getByRole('searchbox', { name: '이름 필터' })).toHaveValue('');
  });

  it('필터 칸에서 ↓를 누르면 첫 행으로 간다', async () => {
    const { grid, user } = setup({ filterable: true }, make(5));
    await user.click(screen.getByRole('searchbox', { name: '이름 필터' }));
    await user.keyboard('{ArrowDown}');
    expect(cell(grid(), 0, 3)).toHaveFocus();
  });

  it('필터를 바꾸면 첫 페이지로 돌아간다', async () => {
    const { user } = setup({ filterable: true, pagination: { defaultPageSize: 10 } });
    await user.click(screen.getByRole('button', { name: '3 페이지' }));
    await user.type(screen.getByRole('searchbox', { name: '이름 필터' }), '대성');
    expect(screen.getByRole('button', { name: '1 페이지' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('총 30건')).toBeInTheDocument();
  });
});

describe('열 설정', () => {
  it('숨기기·순서 바꾸기·처음대로, stateKey로 저장한다', async () => {
    const { grid, user, unmount } = setup({ columnSettings: true, stateKey: 'test-grid' }, make(3));
    await user.click(screen.getByRole('button', { name: '열 설정' }));
    const panel = screen.getByRole('dialog', { name: '열 설정' });
    await user.click(within(panel).getByRole('checkbox', { name: '구분' }));
    expect(within(grid()).queryByRole('columnheader', { name: '구분' })).not.toBeInTheDocument();
    await user.click(within(panel).getByRole('button', { name: '금액 앞으로' }));
    const titles = () => within(grid()).getAllByRole('columnheader').map((h) => h.textContent);
    expect(titles()).toEqual(['번호', '상태', '코드', '이름*(필수)', '금액', '등록일', '사용']);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: '열 설정' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: '열 설정' })).toHaveFocus();

    unmount();
    const again = setup({ columnSettings: true, stateKey: 'test-grid' }, make(3));
    expect(within(again.grid()).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['번호', '상태', '코드', '이름*(필수)', '금액', '등록일', '사용']);
    act(() => again.ref.current!.resetColumnState());
    expect(within(again.grid()).getByRole('columnheader', { name: '구분' })).toBeInTheDocument();
    expect(localStorage.getItem('kb-grid:test-grid')).toBeNull();
  });

  it('마지막 남은 열은 숨길 수 없다', async () => {
    const two: GridColumn<Item>[] = [
      { key: 'id', title: '코드' },
      { key: 'name', title: '이름' },
    ];
    const user = userEvent.setup();
    render(<DataGrid aria-label="목록" columns={two} data={make(2)} rowKey="id" columnSettings defaultColumnVisibility={{ name: false }} />);
    await user.click(screen.getByRole('button', { name: '열 설정' }));
    expect(screen.getByRole('checkbox', { name: '코드' })).toBeDisabled();
  });

  it('제어 모드 columnVisibility', () => {
    const onChange = vi.fn();
    const { grid, rerender } = setup({ columnVisibility: { amount: false }, onColumnVisibilityChange: onChange }, make(2));
    expect(within(grid()).queryByRole('columnheader', { name: '금액' })).not.toBeInTheDocument();
    rerender(<DataGrid aria-label="목록" columns={columns} data={make(2)} rowKey="id" rowNumber columnVisibility={{ amount: true }} />);
    expect(within(grid()).getByRole('columnheader', { name: '금액' })).toBeInTheDocument();
  });

  it('applyOrder·applyVisibility', () => {
    const cols: GridColumn<Item>[] = [{ key: 'id', title: 'a' }, { title: '묶음', children: [{ key: 'name', title: 'b' }, { key: 'kind', title: 'c' }] }, { key: 'amount', title: 'd' }];
    expect(applyOrder(cols, ['amount', 'group:묶음']).map((c) => c.title)).toEqual(['d', '묶음', 'a']);
    expect(applyVisibility(cols, new Set(['name', 'kind'])).map((c) => c.title)).toEqual(['a', 'd']);
  });
});

describe('복사·붙여넣기', () => {
  const clip = (text = '') => {
    const store: Record<string, string> = { 'text/plain': text };
    return { setData: vi.fn((t: string, v: string) => (store[t] = v)), getData: (t: string) => store[t] ?? '', store };
  };

  it('현재 칸을 복사한다(숫자는 콤마 없이, 선택은 이름)', async () => {
    const { grid, user } = setup({}, make(3));
    await user.click(cell(grid(), 0, 5));
    const c = clip();
    fireEvent.copy(cell(grid(), 0, 5), { clipboardData: c });
    expect(c.store['text/plain']).toBe('1000');
    await user.click(cell(grid(), 0, 4));
    fireEvent.copy(cell(grid(), 0, 4), { clipboardData: c });
    expect(c.store['text/plain']).toBe('매입');
  });

  it('체크한 행은 머리글과 함께 TSV로 복사한다', async () => {
    const { grid, ref, user } = setup({ rowSelection: true }, make(3));
    act(() => ref.current!.setSelectedKeys(['R001', 'R003']));
    await user.click(cell(grid(), 0, 3));
    const c = clip();
    fireEvent.copy(cell(grid(), 0, 3), { clipboardData: c });
    expect(parseTSV(c.store['text/plain']!)).toEqual([
      ['코드', '이름', '구분', '금액', '등록일', '사용'],
      ['R001', '한빛1', '매입', '1000', '2026-01-01', 'N'],
      ['R003', '대성3', '매입', '3000', '2026-03-01', 'Y'],
    ]);
  });

  it('붙여넣기: 현재 칸부터 채우고, 형식이 틀리거나 편집할 수 없는 칸은 건너뛴다', async () => {
    const onCellChange = vi.fn();
    const { grid, ref, user } = setup({ onCellChange }, make(3));
    await user.click(cell(grid(), 0, 3)); // 이름
    fireEvent.paste(cell(grid(), 0, 3), { clipboardData: clip('가\t매출\t1,500\n나\t없음\tabc\t2026.5.1') });
    const rows = ref.current!.getRows();
    expect(rows[0]!.data).toMatchObject({ name: '가', kind: 'S', amount: 1500 });
    expect(rows[0]!.status).toBe('U');
    expect(rows[1]!.data).toMatchObject({ name: '나', kind: 'S', amount: 2000, since: '2026-05-01' });
    expect(onCellChange).toHaveBeenCalledTimes(5);
    expect(screen.getByText('5칸을 붙여 넣었습니다. 2칸은 편집할 수 없거나 형식이 맞지 않아 건너뛰었습니다.')).toBeInTheDocument();
  });

  it('편집할 수 없는 열에는 붙여 넣지 않는다', async () => {
    const { grid, ref, user } = setup({}, make(2));
    await user.click(cell(grid(), 0, 2)); // 코드(편집 불가)
    fireEvent.paste(cell(grid(), 0, 2), { clipboardData: clip('X\t새이름') });
    expect(ref.current!.getRows()[0]!.data).toMatchObject({ id: 'R001', name: '새이름' });
  });

  it('TSV 따옴표 규칙', () => {
    const lines = [['a\tb', '줄\n바꿈', 'x"y'], ['', '1']];
    expect(parseTSV(toTSV(lines))).toEqual(lines);
    expect(parseTSV('a\tb\r\nc\td\r\n')).toEqual([['a', 'b'], ['c', 'd']]);
  });
});

describe('접근성', () => {
  it('필터·열 설정·페이지가 있어도 위반이 없다', async () => {
    const { container, user } = setup({ filterable: true, columnSettings: true, rowSelection: true, summary: true, pagination: { defaultPageSize: 10, showQuickJumper: true } });
    await expectNoA11yViolations(container);
    await user.click(screen.getByRole('button', { name: '열 설정' }));
    await expectNoA11yViolations(container);
  });
});

describe('다시 조회할 때 보던 행 유지', () => {
  it('data가 바뀌어도 같은 키의 행이 있으면 그 페이지·행에 머물고 새 값으로 다시 알린다', () => {
    const onActive = vi.fn();
    const data = make(45);
    const { grid, rerender } = setup({ pagination: { defaultPageSize: 20 }, onActiveRowChange: onActive }, data);
    // 2페이지 4번째 행(R024)을 누른다.
    fireEvent.click(screen.getByRole('button', { name: '다음 페이지' }));
    fireEvent.mouseDown(cell(grid(), 3, 2));
    fireEvent.click(cell(grid(), 3, 2));
    expect(onActive).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'R024' }), 'R024');

    // 같은 행 값만 바뀐 새 배열로 다시 조회
    const next = data.map((r) => (r.id === 'R024' ? { ...r, name: '바뀐 이름' } : { ...r }));
    onActive.mockClear();
    rerender(<DataGrid aria-label="목록" columns={columns} data={next} rowKey="id" rowNumber pagination={{ defaultPageSize: 20 }} onActiveRowChange={onActive} />);
    expect(onActive).toHaveBeenCalledTimes(1);
    expect(onActive).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'R024', name: '바뀐 이름' }), 'R024');
    expect(bodyRows(grid())[0]).toHaveTextContent('R021');
  });

  it('보던 행이 없어지면 첫 페이지 첫 행으로 간다', () => {
    const onActive = vi.fn();
    const data = make(45);
    const { grid, rerender } = setup({ pagination: { defaultPageSize: 20 }, onActiveRowChange: onActive }, data);
    fireEvent.click(screen.getByRole('button', { name: '다음 페이지' }));
    fireEvent.click(cell(grid(), 3, 2));
    rerender(<DataGrid aria-label="목록" columns={columns} data={data.slice(0, 10)} rowKey="id" rowNumber pagination={{ defaultPageSize: 20 }} onActiveRowChange={onActive} />);
    expect(onActive).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'R001' }), 'R001');
  });
});
