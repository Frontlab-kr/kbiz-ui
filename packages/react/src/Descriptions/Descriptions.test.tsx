import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Descriptions, layoutRows, type DescriptionsItem } from './Descriptions';

const items: DescriptionsItem[] = [
  { label: '거래처코드', children: 'C-001' },
  { label: '거래처명', children: '(주)한빛상사' },
  { label: '대표자', children: '김민준' },
  { label: '주소', children: '서울시 중구', span: 2 },
  { label: '비고', children: null },
];

describe('layoutRows', () => {
  it('column 단위로 줄을 나누고 줄 끝 항목이 남은 칸을 채운다', () => {
    const rows = layoutRows(items, 2);
    expect(rows.map((r) => r.map((c) => c.span))).toEqual([[1, 1], [2], [2], [2]]);
  });

  it('span이 column보다 크면 column으로 줄인다', () => {
    expect(layoutRows([{ label: 'a', span: 5 }], 3).map((r) => r.map((c) => c.span))).toEqual([[3]]);
  });

  it('줄에 안 들어가면 다음 줄로 넘긴다', () => {
    const rows = layoutRows([{ label: 'a' }, { label: 'b', span: 3 }], 3);
    expect(rows.map((r) => r.map((c) => c.span))).toEqual([[3], [3]]);
  });
});

describe('Descriptions', () => {
  it('라벨은 행 머리글, 값은 칸으로 그리고 제목이 표 이름이 된다', () => {
    render(<Descriptions title="거래처 상세" items={items} />);
    const table = screen.getByRole('table', { name: '거래처 상세' });
    expect(within(table).getByRole('rowheader', { name: '거래처명' })).toBeInTheDocument();
    expect(within(table).getByRole('cell', { name: '(주)한빛상사' })).toBeInTheDocument();
    expect(within(table).getByRole('cell', { name: '서울시 중구' })).toHaveAttribute('colspan', '3');
    expect(within(table).getByRole('cell', { name: '-' })).toBeInTheDocument();
  });

  it('emptyText와 labelWidth', () => {
    render(<Descriptions aria-label="요약" items={[{ label: '비고' }]} emptyText="없음" labelWidth={120} column={1} />);
    expect(screen.getByRole('table', { name: '요약' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '없음' })).toBeInTheDocument();
    expect(screen.getByRole('rowheader', { name: '비고' })).toHaveStyle({ width: '120px' });
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Descriptions title="거래처 상세" items={items} extra={<button type="button">수정</button>} />);
    await expectNoA11yViolations(container);
  });
});
