import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Progress } from './Progress';

describe('Progress', () => {
  it('진행률을 progressbar 값으로 알리고 글자로 보여 준다', () => {
    render(<Progress aria-label="엑셀 업로드" percent={45} />);
    const bar = screen.getByRole('progressbar', { name: '엑셀 업로드' });
    expect(bar).toHaveAttribute('aria-valuenow', '45');
    expect(bar).toHaveAttribute('aria-valuetext', '45%');
    expect(bar).toHaveTextContent('45%');
  });

  it('범위를 벗어난 값은 0~100으로 맞추고 100이면 완료', () => {
    const { rerender } = render(<Progress aria-label="처리" percent={-10} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
    rerender(<Progress aria-label="처리" percent={130} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '완료 100%');
    expect(screen.getByRole('progressbar')).toHaveTextContent('완료');
  });

  it('오류 상태는 글자로도 알린다', () => {
    render(<Progress aria-label="처리" percent={60} status="exception" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '오류 60%');
    expect(screen.getByRole('progressbar')).toHaveTextContent('오류');
  });

  it('format과 showInfo', () => {
    const { rerender } = render(<Progress aria-label="처리" percent={30} format={(p) => `${p * 10}건 / 1,000건`} />);
    expect(screen.getByRole('progressbar')).toHaveTextContent('300건 / 1,000건');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '300건 / 1,000건');
    rerender(<Progress aria-label="처리" percent={30} showInfo={false} />);
    expect(screen.getByRole('progressbar')).toHaveTextContent('');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Progress aria-label="업로드" percent={45} />
        <Progress aria-label="완료" percent={100} />
        <Progress aria-label="실패" percent={70} status="exception" size="small" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
