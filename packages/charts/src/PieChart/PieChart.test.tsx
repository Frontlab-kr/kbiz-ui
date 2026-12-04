import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { PieChart } from './PieChart';

const data = [
  { status: '결제완료', count: 450 },
  { status: '배송중', count: 300 },
  { status: '배송완료', count: 200 },
  { status: '취소', count: 20 },
  { status: '반품', count: 30 },
  { status: '보류', count: 0 },
  { status: '오류', count: -5 },
];

const renderPie = (props: Partial<React.ComponentProps<typeof PieChart<(typeof data)[number]>>> = {}) =>
  render(<PieChart aria-label="주문 상태 비율" data={data} nameKey="status" valueKey="count" unit="건" {...props} />);

describe('PieChart', () => {
  it('0·음수 값을 빼고 조각을 그린다', () => {
    const { container } = renderPie();
    expect(container.querySelectorAll('svg path')).toHaveLength(5);
    expect(screen.queryByRole('button', { name: /보류/ })).not.toBeInTheDocument();
  });

  it('요약에 전체와 가장 큰 항목을 쓴다', () => {
    renderPie();
    expect(screen.getByRole('group', { name: '주문 상태 비율' })).toHaveAccessibleDescription(/전체 1,000건, 가장 큰 항목 결제완료\(45%\)/);
  });

  it('범례·조각 라벨에 비율을 쓰고 3% 미만 조각 라벨은 생략한다', () => {
    const { container } = renderPie();
    expect(screen.getByRole('button', { name: '결제완료 45%' })).toBeInTheDocument();
    const labels = [...container.querySelectorAll('svg text')].map((t) => t.textContent);
    expect(labels).toEqual(['45%', '30%', '20%', '3%']);
    expect(labels).not.toContain('2%');
  });

  it('범례로 조각을 숨기면 나머지로 비율을 다시 계산한다', async () => {
    renderPie();
    await userEvent.click(screen.getByRole('button', { name: '결제완료 45%' }));
    expect(screen.getByRole('button', { name: '결제완료' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: /배송중 54\.5%/ })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: '주문 상태 비율' })).toHaveAccessibleDescription(/전체 550건/);
  });

  it('키보드로 조각을 옮기며 툴팁과 안내를 보여 준다', async () => {
    const onItemClick = vi.fn();
    renderPie({ onItemClick });
    const plot = screen.getByRole('group', { name: '주문 상태 비율' });
    plot.focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByText('배송중: 300건 (30%)')).toBeInTheDocument();
    expect(document.querySelector('[class*="tooltip"]')).toHaveTextContent('배송중값300건비율30%');
    await userEvent.keyboard('{Enter}');
    expect(onItemClick).toHaveBeenCalledWith(data[1], 1);
    await userEvent.keyboard('{End}');
    expect(screen.getByText('반품: 30건 (3%)')).toBeInTheDocument();
  });

  it('sort는 값 큰 순으로 그린다', async () => {
    renderPie({ sort: true });
    const names = screen.getAllByRole('button').map((b) => b.textContent);
    expect(names).toEqual(['결제완료 45%', '배송중 30%', '배송완료 20%', '반품 3%', '취소 2%']);
  });

  it('도넛 가운데에 합계를 쓴다', () => {
    const { container } = renderPie({ innerRadius: 0.6 });
    expect(container.querySelector('[class*="centerLabel"]')).toHaveTextContent('합계');
    expect(container.querySelector('[class*="centerValue"]')).toHaveTextContent('1,000건');
  });

  it('도넛은 활성 조각을 툴팁 대신 가운데에 보인다', async () => {
    const { container } = renderPie({ innerRadius: 0.6 });
    screen.getByRole('group', { name: '주문 상태 비율' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(container.querySelector('[class*="center"]')).toHaveTextContent('결제완료450건45%');
    expect(document.querySelector('[class*="tooltip"]')).not.toBeInTheDocument();
  });

  it('도넛 가운데 글자를 바꿀 수 있다', () => {
    const { container } = renderPie({ innerRadius: 0.6, centerLabel: '총 주문', centerValue: '1천 건' });
    expect(container.querySelector('[class*="center"]')).toHaveTextContent('총 주문1천 건');
  });

  it('조각이 하나면 원 전체를 그린다', () => {
    const { container } = render(<PieChart aria-label="한 항목" data={[{ n: 'A', v: 5 }]} nameKey="n" valueKey="v" />);
    expect(container.querySelector('svg path')?.getAttribute('d')).toMatch(/A.*A/);
  });

  it('표로 보기에 값과 비율을 쓴다', () => {
    renderPie();
    expect(screen.getByRole('rowheader', { name: '배송중' }).parentElement).toHaveTextContent('배송중300건30%');
  });

  it('데이터가 없으면 빈 글자를 보인다', () => {
    render(<PieChart aria-label="빈 차트" data={[{ n: 'A', v: 0 }]} nameKey="n" valueKey="v" emptyText="자료 없음" />);
    expect(screen.getByText('자료 없음')).toBeInTheDocument();
  });

  it('마우스를 올리면 툴팁을 보인다', () => {
    const { container } = renderPie();
    fireEvent.mouseEnter(container.querySelectorAll('svg path')[2]!);
    expect(document.querySelector('[class*="tooltip"]')).toHaveTextContent('배송완료');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = renderPie({ innerRadius: 0.6, legendPosition: 'bottom' });
    await expectNoA11yViolations(container);
  });
});
