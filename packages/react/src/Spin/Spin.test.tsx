import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Skeleton, Spin } from './Spin';

afterEach(() => vi.useRealTimers());

describe('Spin', () => {
  it('혼자 쓰면 상태 영역으로 "불러오는 중"을 알린다', () => {
    render(<Spin />);
    expect(screen.getByRole('status')).toHaveTextContent('불러오는 중');
  });

  it('spinning이 false면 그리지 않는다', () => {
    const { container } = render(<Spin spinning={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('tip이 있으면 tip을 보여 준다', () => {
    render(<Spin tip="조회 중입니다" />);
    expect(screen.getByRole('status')).toHaveTextContent('조회 중입니다');
  });

  it('내용을 감싸면 내용에 aria-busy를 달고 끝나면 뗀다', () => {
    const { rerender } = render(
      <Spin spinning>
        <p>목록</p>
      </Spin>,
    );
    expect(screen.getByText('목록').parentElement).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('status')).toBeInTheDocument();
    rerender(
      <Spin spinning={false}>
        <p>목록</p>
      </Spin>,
    );
    expect(screen.getByText('목록').parentElement).not.toHaveAttribute('aria-busy');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('delay보다 빨리 끝나면 표시하지 않는다', () => {
    vi.useFakeTimers();
    const { rerender } = render(<Spin delay={300} />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(200));
    rerender(<Spin delay={300} spinning={false} />);
    act(() => vi.advanceTimersByTime(500));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    rerender(<Spin delay={300} spinning />);
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <Spin tip="저장 중">
        <p>상세</p>
      </Spin>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Skeleton', () => {
  it('불러오는 중이면 막대를 숨긴 채 상태만 알리고, 끝나면 내용을 그린다', () => {
    const { container, rerender } = render(
      <Skeleton rows={2}>
        <p>내용</p>
      </Skeleton>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('불러오는 중');
    expect(screen.queryByText('내용')).not.toBeInTheDocument();
    expect(container.querySelectorAll('.kb-Spin-bar')).toHaveLength(3);
    rerender(
      <Skeleton loading={false} rows={2}>
        <p>내용</p>
      </Skeleton>,
    );
    expect(screen.getByText('내용')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Skeleton />);
    await expectNoA11yViolations(container);
  });
});
