import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../test/axe';
import { DataGrid } from './DataGrid';
import { readXlsx, writeXlsx } from './excel/xlsx';
import type { DataGridRef, GridColumn } from './types';

type Customer = { code: string; name: string; kind: string; limit: number; since: string; active: boolean };

const data: Customer[] = [
  { code: 'C-001', name: '한빛상사', kind: 'B', limit: 12500000, since: '2026-12-03', active: true },
  { code: 'C-002', name: '대성물산', kind: 'S', limit: 3280000, since: '2026-12-01', active: false },
  { code: 'C-003', name: '가람유통', kind: 'B', limit: 500000, since: '2026-11-20', active: true },
];

const columns: GridColumn<Customer>[] = [
  { key: 'code', title: '코드', width: 80, fixed: 'left' },
  {
    title: '거래처',
    children: [
      { key: 'name', title: '거래처명', editable: true, required: true },
      { key: 'kind', title: '구분', type: 'select', editable: true, options: [{ value: 'B', label: '매입' }, { value: 'S', label: '매출' }] },
    ],
  },
  { key: 'limit', title: '여신한도', type: 'number', editable: true, summary: 'sum' },
  { key: 'since', title: '등록일', type: 'date', editable: true },
  { key: 'active', title: '사용', type: 'checkbox', editable: true },
];

function setup(props: Partial<Parameters<typeof DataGrid<Customer>>[0]> = {}) {
  const ref = createRef<DataGridRef<Customer>>();
  const utils = render(
    <DataGrid ref={ref} aria-label="거래처 목록" columns={columns} data={data} rowKey="code" rowSelection rowNumber summary {...props} />,
  );
  const grid = screen.getByRole('grid', { name: '거래처 목록' });
  return { ...utils, ref, grid, user: userEvent.setup() };
}

const cell = (grid: HTMLElement, row: number, col: number) => grid.querySelector<HTMLElement>(`[data-row="${row}"][data-col="${col}"]`)!;

describe('DataGrid', () => {
  it('다단 헤더·형식·합계를 그린다', () => {
    const { grid } = setup();
    const headers = within(grid).getAllByRole('columnheader').map((h) => h.textContent);
    expect(headers).toEqual(expect.arrayContaining(['거래처', '거래처명*(필수)', '구분', '여신한도', '등록일']));
    expect(within(grid).getByRole('columnheader', { name: '거래처' })).toHaveAttribute('colspan', '2');
    expect(within(grid).getByRole('columnheader', { name: '코드' })).toHaveAttribute('rowspan', '2');
    expect(within(grid).getByText('12,500,000')).toBeInTheDocument();
    expect(within(grid).getByText('2026.12.03')).toBeInTheDocument();
    expect(within(grid).getAllByText('매입')).toHaveLength(2);
    expect(within(grid).getByText('16,280,000')).toBeInTheDocument(); // 합계
  });

  it('헤더를 누르면 정렬하고 aria-sort를 바꾼다', async () => {
    const { grid, user } = setup();
    const th = within(grid).getByRole('columnheader', { name: '여신한도' });
    await user.click(within(th).getByText('여신한도'));
    expect(th).toHaveAttribute('aria-sort', 'ascending');
    const names = () => within(grid).getAllByRole('row').slice(2, 5).map((r) => r.textContent);
    expect(names()[0]).toContain('가람유통');
    await user.click(within(th).getByText('여신한도'));
    expect(th).toHaveAttribute('aria-sort', 'descending');
    expect(names()[0]).toContain('한빛상사');
  });

  it('키보드로 칸을 옮기고 글자를 치면 편집, Enter로 확정하면 수정(U)', async () => {
    const onCellChange = vi.fn();
    const { grid, user, ref } = setup({ onCellChange });
    // 선택(0) 번호(1) 상태(2) 코드(3) 거래처명(4)
    await user.click(cell(grid, 0, 4));
    expect(cell(grid, 0, 4)).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(cell(grid, 1, 4)).toHaveFocus();
    await user.keyboard('X');
    const editor = within(grid).getByRole('textbox', { name: '거래처명' });
    expect(editor).toHaveValue('X');
    await user.keyboard('물산{Enter}');
    expect(cell(grid, 2, 4)).toHaveFocus();
    expect(cell(grid, 1, 4)).toHaveTextContent('X물산');
    expect(within(grid).getByText('수정')).toBeInTheDocument();
    expect(onCellChange).toHaveBeenCalledWith(expect.objectContaining({ columnKey: 'name', value: 'X물산', oldValue: '대성물산' }));
    expect(ref.current!.getChanges().updated).toEqual([{ ...data[1], name: 'X물산' }]);
  });

  it('Esc는 편집을 취소한다', async () => {
    const { grid, user } = setup();
    await user.dblClick(cell(grid, 0, 4));
    await user.keyboard('{Control>}a{/Control}다른이름{Escape}');
    expect(cell(grid, 0, 4)).toHaveTextContent('한빛상사');
    expect(cell(grid, 0, 4)).toHaveFocus();
  });

  it('숫자·날짜 편집', async () => {
    const { grid, user, ref } = setup();
    await user.click(cell(grid, 0, 6));
    await user.keyboard('{Enter}');
    const num = within(grid).getByRole('spinbutton', { name: '여신한도' });
    await user.clear(num);
    await user.type(num, '7000{Tab}');
    expect(cell(grid, 0, 6)).toHaveTextContent('7,000');
    expect(cell(grid, 0, 7)).toHaveFocus();
    await user.keyboard('20270101{Enter}');
    expect(cell(grid, 0, 7)).toHaveTextContent('2027.01.01');
    expect(ref.current!.getData()[0]).toMatchObject({ limit: 7000, since: '2027-01-01' });
  });

  it('행 추가·체크·삭제와 변경 추출', async () => {
    const { grid, user, ref } = setup({ newRow: () => ({ kind: 'B', active: true, limit: 0 }) });
    act(() => void ref.current!.addRow({ code: '', name: '신규거래처' }));
    expect(within(grid).getByText('신규')).toBeInTheDocument();
    await user.click(within(grid).getByRole('checkbox', { name: '3행 선택' }));
    act(() => ref.current!.deleteRows());
    expect(within(grid).getByText('삭제')).toBeInTheDocument();
    const changes = ref.current!.getChanges();
    expect(changes.created).toHaveLength(1);
    expect(changes.deleted.map((d) => d.code)).toEqual(['C-002']);
    // 합계는 삭제 행을 뺀다
    expect(within(grid).getByText('13,000,000')).toBeInTheDocument();
    act(() => ref.current!.commit());
    expect(ref.current!.hasChanges()).toBe(false);
    expect(ref.current!.getData()).toHaveLength(3);
  });

  it('전체 선택과 Space 선택', async () => {
    const onSelectionChange = vi.fn();
    const { grid, user } = setup({ onSelectionChange });
    await user.click(within(grid).getByRole('checkbox', { name: '전체 행 선택' }));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['C-001', 'C-002', 'C-003'], data);
    await user.click(cell(grid, 0, 3));
    await user.keyboard(' ');
    expect(onSelectionChange).toHaveBeenLastCalledWith(['C-002', 'C-003'], [data[1], data[2]]);
  });

  it('체크 열은 Space로 바꾼다', async () => {
    const { grid, user, ref } = setup();
    await user.click(cell(grid, 1, 8));
    await user.keyboard(' ');
    expect(ref.current!.getData()[1]?.active).toBe(true);
  });

  it('validate: 필수 칸 오류를 표시하고 첫 칸으로 포커스', async () => {
    const { grid, ref } = setup();
    act(() => void ref.current!.addRow({ code: '' }));
    let errors: ReturnType<DataGridRef<Customer>['validate']> = [];
    act(() => {
      errors = ref.current!.validate();
    });
    expect(errors).toEqual([expect.objectContaining({ rowKey: 'new-1', columnKey: 'name', message: '거래처명을(를) 입력하세요.' })]);
    const invalid = grid.querySelector('[aria-invalid="true"]');
    expect(invalid).toHaveFocus();
  });

  it('data가 바뀌면 변경 상태를 지운다', () => {
    const { ref, rerender } = setup();
    act(() => ref.current!.updateRow('C-001', { name: '변경' }));
    expect(ref.current!.hasChanges()).toBe(true);
    rerender(<DataGrid ref={ref} aria-label="거래처 목록" columns={columns} data={[...data]} rowKey="code" />);
    expect(ref.current!.hasChanges()).toBe(false);
  });

  it('엑셀 업로드: 머리글을 열 제목과 맞춰 신규 행으로 넣는다', async () => {
    const { ref, grid } = setup();
    const bytes = await writeXlsx({
      header: [['코드', '거래처명', '구분', '여신한도', '등록일']],
      rows: [['C-009', '엑셀거래처', '매출', 1000, { date: '2026-12-04' }]],
    });
    let count = 0;
    await act(async () => {
      count = await ref.current!.importExcel(new Blob([bytes as BlobPart]));
    });
    expect(count).toBe(1);
    expect(ref.current!.getChanges().created).toEqual([
      { code: 'C-009', name: '엑셀거래처', kind: 'S', limit: 1000, since: '2026-12-04' },
    ]);
    expect(within(grid).getByText('엑셀거래처')).toBeInTheDocument();
  });

  it('엑셀 다운로드: 다단 헤더를 병합해 쓴다', async () => {
    const { ref } = setup();
    let blob: Blob | undefined;
    const createURL = vi.fn((b: Blob) => ((blob = b), 'blob:x'));
    Object.assign(URL, { createObjectURL: createURL, revokeObjectURL: vi.fn() });
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    await act(() => ref.current!.exportExcel({ fileName: '거래처' }));
    expect(click).toHaveBeenCalled();
    const rows = await readXlsx(new Uint8Array(await blob!.arrayBuffer()));
    expect(rows[0]).toEqual(['코드', '거래처', '거래처', '여신한도', '등록일', '사용']);
    expect(rows[1]).toEqual(['코드', '거래처명', '구분', '여신한도', '등록일', '사용']);
    expect(rows[2]).toEqual(['C-001', '한빛상사', '매입', 12500000, 46359, true]);
  });

  it('엑셀 다운로드: exportValue로 내보낼 값을 바꾸고 exportable=false 열은 뺀다', async () => {
    const cols: GridColumn<Customer>[] = [
      { key: 'code', title: '코드', exportable: false },
      { key: 'name', title: '거래처명', render: (v) => `**${String(v)}**`, exportValue: (v) => `${String(v).slice(0, 1)}**` },
    ];
    const ref = createRef<DataGridRef<Customer>>();
    render(<DataGrid ref={ref} aria-label="내보내기" columns={cols} data={data} rowKey="code" />);
    let blob: Blob | undefined;
    Object.assign(URL, { createObjectURL: vi.fn((b: Blob) => ((blob = b), 'blob:x')), revokeObjectURL: vi.fn() });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    await act(() => ref.current!.exportExcel());
    const rows = await readXlsx(new Uint8Array(await blob!.arrayBuffer()));
    expect(rows[0]).toEqual(['거래처명']);
    expect(rows[1]).toEqual(['한**']);
  });

  it('많은 행은 보이는 부분만 그린다', () => {
    const many = Array.from({ length: 5000 }, (_, i) => ({ ...data[0]!, code: `C-${i}` }));
    const { grid } = setup({ data: many });
    expect(grid).toHaveAttribute('aria-rowcount', String(2 + 5000 + 1));
    expect(within(grid).getAllByRole('row').length).toBeLessThan(200);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = setup();
    await expectNoA11yViolations(container);
  });
});
