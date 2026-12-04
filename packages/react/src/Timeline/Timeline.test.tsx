import { render, screen, within } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Timeline, type TimelineItem } from './Timeline';

const items: TimelineItem[] = [
  { children: '기안 상신', label: '2026.12.01 09:12' },
  {
    children: '팀장 승인',
    label: '2026.12.01 13:40',
    color: 'success',
    statusText: '승인',
  },
  {
    children: '본부장 반려',
    label: '2026.12.02 10:05',
    color: 'danger',
    statusText: '반려',
  },
];

describe('Timeline', () => {
  it('순서 목록으로 항목을 그리고 aria-label을 붙인다', () => {
    render(<Timeline items={items} aria-label="결재 이력" />);
    const list = screen.getByRole('list', { name: '결재 이력' });
    expect(list.tagName).toBe('OL');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
  });

  it('statusText를 내용 앞에 숨은 글자로 읽는다', () => {
    render(<Timeline items={items} />);
    const li = screen.getAllByRole('listitem');
    expect(li[1]).toHaveTextContent('승인: 팀장 승인');
    expect(li[2]).toHaveTextContent('반려: 본부장 반려');
  });

  it('label이 있으면 날짜 열이 생기고, 없으면 생기지 않는다', () => {
    const { container, rerender } = render(<Timeline items={items} />);
    expect(container.querySelector('ol')).toHaveClass('kb-Timeline-hasLabel');
    expect(screen.getByText('2026.12.01 09:12')).toBeInTheDocument();
    rerender(<Timeline items={[{ children: '접수' }, { children: '처리' }]} />);
    expect(container.querySelector('ol')).not.toHaveClass('kb-Timeline-hasLabel');
  });

  it('pending이면 마지막에 진행 중 항목을 덧붙이고, 앞 항목 연결선이 점선이 된다', () => {
    render(<Timeline items={items.slice(0, 2)} pending="본부장 승인 대기 중" />);
    const li = screen.getAllByRole('listitem');
    expect(li).toHaveLength(3);
    expect(li[2]).toHaveTextContent('진행 중: 본부장 승인 대기 중');
    expect(li[2]).toHaveClass('kb-Timeline-pending');
    expect(li[1]).toHaveClass('kb-Timeline-dashed');
    expect(li[0]).not.toHaveClass('kb-Timeline-dashed');
  });

  it('reverse면 순서를 뒤집고 진행 중 항목이 맨 위로 간다', () => {
    render(<Timeline items={items.slice(0, 2)} pending="대기 중" reverse />);
    const li = screen.getAllByRole('listitem');
    expect(li[0]).toHaveTextContent('대기 중');
    expect(li[0]).toHaveClass('kb-Timeline-dashed');
    expect(li[2]).toHaveTextContent('기안 상신');
  });

  it('색 클래스와 사용자 점, alternate 배치, ref·className을 지원한다', () => {
    const ref = createRef<HTMLOListElement>();
    const { container } = render(
      <Timeline
        ref={ref}
        mode="alternate"
        className="custom"
        items={[
          { children: '출고', color: 'gray', dot: <svg data-testid="dot" /> },
          { children: '배송 완료', color: 'warning' },
        ]}
      />,
    );
    expect(ref.current).toBe(container.querySelector('ol'));
    expect(ref.current).toHaveClass('kb-Timeline-alternate', 'custom');
    expect(screen.getAllByRole('listitem')[0]).toHaveClass('kb-Timeline-gray');
    expect(screen.getAllByRole('listitem')[1]).toHaveClass('kb-Timeline-warning');
    expect(screen.getByTestId('dot').closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Timeline items={items} aria-label="결재 이력" pending="대기 중" />
        <Timeline items={items} mode="alternate" reverse />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
