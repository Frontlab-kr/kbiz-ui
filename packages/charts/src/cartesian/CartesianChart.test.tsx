import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { AreaChart } from '../AreaChart/AreaChart';
import { BarChart } from '../BarChart/BarChart';
import { ComboChart } from '../ComboChart/ComboChart';
import { LineChart } from '../LineChart/LineChart';

type Row = { month: string; sales: number | null; cost: number | null; rate?: number | null };

const data: Row[] = [
  { month: '1월', sales: 182_000_000, cost: 121_000_000, rate: 3.2 },
  { month: '2월', sales: 165_000_000, cost: 118_000_000, rate: -9.3 },
  { month: '3월', sales: 214_000_000, cost: 132_000_000, rate: 29.7 },
];

const series = [
  { key: 'sales', name: '매출' },
  { key: 'cost', name: '비용' },
] as const;

const plot = () => screen.getByRole('group', { name: '월별 매출' });
const live = (container: HTMLElement) => container.querySelector('[aria-live="polite"]')!;

describe('CartesianChart 렌더', () => {
  it('BarChart는 계열×항목만큼 막대를 그리고 차트 이름·요약을 붙인다', () => {
    const { container } = render(<BarChart aria-label="월별 매출" data={data} xKey="month" unit="원" series={[...series]} />);
    expect(plot()).toHaveAttribute('aria-roledescription', '차트');
    expect(container.querySelectorAll('svg rect[fill^="var(--kb-chart-series"]')).toHaveLength(6);
    expect(plot()).toHaveAccessibleDescription(/항목 3개\. 매출: 최저 2월 165,000,000원, 최고 3월 214,000,000원\./);
  });

  it('LineChart는 계열마다 선 하나를 그리고 점을 찍는다', () => {
    const { container } = render(<LineChart aria-label="월별 매출" data={data} xKey="month" series={[...series]} />);
    expect(container.querySelectorAll('svg path[fill="none"]')).toHaveLength(2);
    expect(container.querySelectorAll('svg circle')).toHaveLength(6);
  });

  it('LineChart showDots=false면 점을 고른 항목에만 찍는다', () => {
    const { container } = render(<LineChart aria-label="월별 매출" data={data} xKey="month" series={[...series]} showDots={false} />);
    expect(container.querySelectorAll('svg circle')).toHaveLength(0);
    fireEvent.keyDown(plot(), { key: 'Home' });
    expect(container.querySelectorAll('svg circle')).toHaveLength(2);
  });

  it('AreaChart는 채운 영역과 윗선을 그린다', () => {
    const { container } = render(<AreaChart aria-label="월별 매출" data={data} xKey="month" series={[...series]} />);
    expect(container.querySelectorAll('svg path[fill-opacity]')).toHaveLength(2);
  });

  it('ComboChart는 막대와 선을 섞는다', () => {
    const { container } = render(
      <ComboChart
        aria-label="월별 매출"
        data={data}
        xKey="month"
        series={[
          { key: 'sales', name: '매출' },
          { key: 'cost', name: '비용', type: 'line' },
        ]}
      />,
    );
    expect(container.querySelectorAll('svg rect[fill^="var(--kb-chart-series"]')).toHaveLength(3);
    expect(container.querySelectorAll('svg path[fill="none"]')).toHaveLength(1);
  });

  it('데이터가 없으면 emptyText를 보이고 포커스·표가 없다', () => {
    const { container } = render(<BarChart aria-label="월별 매출" data={[] as Row[]} xKey="month" series={[...series]} emptyText="조회 결과가 없습니다." />);
    expect(screen.getByText('조회 결과가 없습니다.')).toBeInTheDocument();
    expect(plot()).not.toHaveAttribute('tabindex');
    expect(container.querySelector('svg')).toBeNull();
    expect(screen.queryByText('표로 보기')).toBeNull();
  });
});

describe('범례', () => {
  it('누르면 계열을 숨기고 aria-pressed가 바뀌며, 마지막 하나는 끌 수 없다', () => {
    const { container } = render(<BarChart aria-label="월별 매출" data={data} xKey="month" series={[...series]} />);
    const legend = screen.getByRole('list', { name: '월별 매출 범례' });
    const sales = within(legend).getByRole('button', { name: '매출' });
    const cost = within(legend).getByRole('button', { name: '비용' });
    expect(sales).toHaveAttribute('aria-pressed', 'true');
    expect(sales).toBeEnabled();

    fireEvent.click(sales);
    expect(sales).toHaveAttribute('aria-pressed', 'false');
    expect(cost).toBeDisabled();
    expect(container.querySelectorAll('svg rect[fill^="var(--kb-chart-series"]')).toHaveLength(3);

    fireEvent.click(sales);
    expect(sales).toHaveAttribute('aria-pressed', 'true');
    expect(cost).toBeEnabled();
  });

  it('계열이 하나면 범례가 없다(showLegend로 켤 수 있다)', () => {
    const one = [{ key: 'sales' as const, name: '매출' }];
    const { rerender } = render(<BarChart aria-label="월별 매출" data={data} xKey="month" series={one} />);
    expect(screen.queryByRole('list')).toBeNull();
    rerender(<BarChart aria-label="월별 매출" data={data} xKey="month" series={one} showLegend />);
    expect(screen.getByRole('button', { name: '매출' })).toBeDisabled();
  });
});

describe('키보드', () => {
  it('← → Home End로 항목을 옮기며 aria-live로 값을 읽는다', () => {
    const { container } = render(<BarChart aria-label="월별 매출" data={data} xKey="month" unit="원" series={[...series]} />);
    const g = plot();
    expect(g).toHaveAttribute('tabindex', '0');

    fireEvent.keyDown(g, { key: 'ArrowRight' });
    expect(live(container)).toHaveTextContent('1월: 매출 182,000,000원, 비용 121,000,000원');
    fireEvent.keyDown(g, { key: 'ArrowRight' });
    expect(live(container)).toHaveTextContent('2월: 매출 165,000,000원');
    fireEvent.keyDown(g, { key: 'End' });
    expect(live(container)).toHaveTextContent('3월:');
    fireEvent.keyDown(g, { key: 'ArrowRight' }); // 끝에서 멈춘다
    expect(live(container)).toHaveTextContent('3월:');
    fireEvent.keyDown(g, { key: 'Home' });
    expect(live(container)).toHaveTextContent('1월:');
    fireEvent.keyDown(g, { key: 'ArrowLeft' }); // 처음에서 멈춘다
    expect(live(container)).toHaveTextContent('1월:');
  });

  it('고른 항목의 툴팁을 보이고 Esc로 닫는다', () => {
    const { container } = render(<BarChart aria-label="월별 매출" data={data} xKey="month" unit="원" series={[...series]} />);
    const g = plot();
    fireEvent.keyDown(g, { key: 'End' });
    const tip = container.querySelector('[class*="tooltip"][aria-hidden="true"]');
    expect(tip).toHaveTextContent('3월');
    expect(tip).toHaveTextContent('214,000,000원');
    fireEvent.keyDown(g, { key: 'Escape' });
    expect(container.querySelector('[class*="tooltip"][aria-hidden="true"]')).toBeNull();
  });

  it('Enter로 onItemClick을 부른다', () => {
    const onItemClick = vi.fn();
    render(<LineChart aria-label="월별 매출" data={data} xKey="month" series={[...series]} onItemClick={onItemClick} />);
    const g = plot();
    fireEvent.keyDown(g, { key: 'Enter' }); // 고른 항목이 없으면 아무 일도 없다
    expect(onItemClick).not.toHaveBeenCalled();
    fireEvent.keyDown(g, { key: 'ArrowRight' });
    fireEvent.keyDown(g, { key: 'ArrowRight' });
    fireEvent.keyDown(g, { key: 'Enter' });
    expect(onItemClick).toHaveBeenCalledWith(data[1], 1);
  });
});

describe('표로 보기', () => {
  it('항목 행·계열 열을 th scope와 함께 보인다', () => {
    const { container } = render(<BarChart aria-label="월별 매출" data={data} xKey="month" unit="원" categoryLabel="월" series={[...series]} />);
    const table = within(container.querySelector('details')!).getByRole('table', { hidden: true });
    const cols = table.querySelectorAll('th[scope="col"]');
    expect([...cols].map((c) => c.textContent)).toEqual(['월', '매출', '비용']);
    const rows = table.querySelectorAll('th[scope="row"]');
    expect([...rows].map((c) => c.textContent)).toEqual(['1월', '2월', '3월']);
    expect(table.querySelector('tbody tr')).toHaveTextContent('1월182,000,000원121,000,000원');
  });

  it('숨긴 계열도 표에는 남는다, showTable=false면 표가 없다', () => {
    const { container, rerender } = render(<BarChart aria-label="월별 매출" data={data} xKey="month" series={[...series]} />);
    fireEvent.click(screen.getByRole('button', { name: '매출' }));
    expect(container.querySelectorAll('th[scope="col"]')).toHaveLength(3);
    rerender(<BarChart aria-label="월별 매출" data={data} xKey="month" series={[...series]} showTable={false} />);
    expect(container.querySelector('details')).toBeNull();
  });
});

describe('빈 값(null)', () => {
  const gap: Row[] = [
    { month: '1월', sales: 10, cost: 1 },
    { month: '2월', sales: 20, cost: 2 },
    { month: '3월', sales: null, cost: 3 },
    { month: '4월', sales: 30, cost: 4 },
    { month: '5월', sales: 40, cost: 5 },
  ];

  it('표·안내에는 "-"로 보이고 선은 끊긴다', () => {
    const { container } = render(<LineChart aria-label="월별 매출" data={gap} xKey="month" series={[...series]} />);
    const rows = container.querySelectorAll('tbody tr');
    expect(rows[2]).toHaveTextContent('3월-3');
    const [salesLine, costLine] = container.querySelectorAll('svg path[fill="none"]');
    expect(salesLine!.getAttribute('d')!.match(/M/g)).toHaveLength(2);
    expect(costLine!.getAttribute('d')!.match(/M/g)).toHaveLength(1);

    fireEvent.keyDown(plot(), { key: 'ArrowRight' });
    fireEvent.keyDown(plot(), { key: 'ArrowRight' });
    fireEvent.keyDown(plot(), { key: 'ArrowRight' });
    expect(live(container)).toHaveTextContent('3월: 매출 -, 비용 3');
  });

  it('부드러운 곡선(smooth)도 빈 값에서 끊긴다', () => {
    const { container } = render(<LineChart aria-label="월별 매출" data={gap} xKey="month" series={[...series]} curve="smooth" />);
    const d = container.querySelector('svg path[fill="none"]')!.getAttribute('d')!;
    expect(d.match(/M/g)).toHaveLength(2);
  });

  it('영역도 빈 값마다 따로 닫는다', () => {
    const { container } = render(<AreaChart aria-label="월별 매출" data={gap} xKey="month" series={[series[0]]} />);
    const d = container.querySelector('svg path[fill-opacity]')!.getAttribute('d')!;
    expect(d.match(/Z/g)).toHaveLength(2);
  });
});

describe('오른쪽 축', () => {
  it("axis: 'right' 계열은 오른쪽 눈금을 따로 쓰고 rightAxisFormat을 따른다", () => {
    const { container } = render(
      <ComboChart
        aria-label="월별 매출"
        data={data}
        xKey="month"
        unit="원"
        rightAxisFormat={(v) => `${v}%`}
        series={[
          { key: 'sales', name: '매출' },
          { key: 'rate', name: '증감률', type: 'line', axis: 'right', format: (v) => `${v}%` },
        ]}
      />,
    );
    const labels = [...container.querySelectorAll('svg text')].map((t) => t.textContent);
    expect(labels).toContain('0%');
    expect(labels.some((l) => l?.endsWith('억'))).toBe(true);
    const right = [...container.querySelectorAll('svg text')].filter((t) => t.textContent?.endsWith('%'));
    const leftX = Number(container.querySelector('svg text')!.getAttribute('x'));
    for (const t of right) expect(Number(t.getAttribute('x'))).toBeGreaterThan(leftX);

    fireEvent.keyDown(plot(), { key: 'ArrowRight' });
    fireEvent.keyDown(plot(), { key: 'ArrowRight' });
    expect(live(container)).toHaveTextContent('2월: 매출 165,000,000원, 증감률 -9.3%');
  });
});

describe('값 라벨', () => {
  it('stacked + showValues는 막대 위에 합계를 쓴다', () => {
    const rows = [
      { q: '1분기', a: 1_240, b: 860 },
      { q: '2분기', a: 1_420, b: 790 },
    ];
    const { container } = render(
      <BarChart
        aria-label="분기별 주문"
        data={rows}
        xKey="q"
        stacked
        showValues
        series={[
          { key: 'a', name: '온라인' },
          { key: 'b', name: '매장' },
        ]}
      />,
    );
    const values = [...container.querySelectorAll('svg text[class*="valueLabel"]')].map((t) => t.textContent);
    expect(values).toEqual(['2,100', '2,210']);
  });

  it('쌓은 계열 가운데 일부가 비어도 나머지 합을 쓴다', () => {
    const rows = [{ q: '1분기', a: 100, b: null }];
    const { container } = render(
      <BarChart
        aria-label="분기별 주문"
        data={rows}
        xKey="q"
        stacked
        showValues
        series={[
          { key: 'a', name: '온라인' },
          { key: 'b', name: '매장' },
        ]}
      />,
    );
    expect(container.querySelector('svg text[class*="valueLabel"]')).toHaveTextContent('100');
  });
});

describe('접근성', () => {
  it('BarChart·LineChart·AreaChart·ComboChart에 axe 위반이 없다', async () => {
    const { container } = render(
      <div>
        <BarChart aria-label="막대" data={data} xKey="month" series={[...series]} showValues />
        <BarChart aria-label="가로 막대" data={data} xKey="month" series={[...series]} horizontal />
        <LineChart aria-label="선" data={data} xKey="month" series={[...series]} curve="smooth" />
        <AreaChart aria-label="영역" data={data} xKey="month" series={[...series]} stacked />
        <ComboChart
          aria-label="혼합"
          data={data}
          xKey="month"
          series={[
            { key: 'sales', name: '매출' },
            { key: 'rate', name: '증감률', type: 'line', axis: 'right' },
          ]}
        />
        <BarChart aria-label="빈 차트" data={[] as Row[]} xKey="month" series={[...series]} />
      </div>,
    );
    fireEvent.keyDown(screen.getByRole('group', { name: '선' }), { key: 'Home' });
    await expectNoA11yViolations(container);
  });
});
