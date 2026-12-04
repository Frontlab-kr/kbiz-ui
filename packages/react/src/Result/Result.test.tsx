import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Result } from './Result';

describe('Result', () => {
  it('제목은 기본 h2, headingLevel로 바꾼다', () => {
    const { rerender } = render(<Result status="success" title="저장했습니다" />);
    expect(screen.getByRole('heading', { level: 2, name: '저장했습니다' })).toBeInTheDocument();
    rerender(<Result status="success" title="저장했습니다" headingLevel={3} />);
    expect(screen.getByRole('heading', { level: 3, name: '저장했습니다' })).toBeInTheDocument();
  });

  it('상태 아이콘은 aria-hidden이고, icon으로 바꾸거나 null로 숨긴다', () => {
    const { container, rerender } = render(<Result status="error" title="실패" />);
    expect(container.querySelector('.kb-Result-icon')).toHaveAttribute('aria-hidden', 'true');
    rerender(<Result status="error" title="실패" icon={<svg data-testid="custom" />} />);
    expect(screen.getByTestId('custom')).toBeInTheDocument();
    rerender(<Result status="error" title="실패" icon={null} />);
    expect(container.querySelector('.kb-Result-icon')).toBeNull();
  });

  it('403·404·500은 숫자와 기본 제목을 보인다', () => {
    const { rerender } = render(<Result status="404" />);
    expect(screen.getByRole('heading', { name: '페이지를 찾을 수 없습니다' })).toBeInTheDocument();
    expect(screen.getByText('404')).toBeInTheDocument();
    rerender(<Result status="403" title={null} />);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('subTitle·children·extra를 보이고 role을 지정할 수 있다', () => {
    render(
      <Result status="error" role="alert" title="처리에 실패했습니다" subTitle="잠시 후 다시 시도해 주세요." extra={<button type="button">다시 시도</button>}>
        오류 코드 E-1024
      </Result>,
    );
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('잠시 후 다시 시도해 주세요.');
    expect(alert).toHaveTextContent('오류 코드 E-1024');
    expect(screen.getByRole('button', { name: '다시 시도' })).toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        {(['success', 'error', 'info', 'warning', '403', '404', '500'] as const).map((s) => (
          <Result key={s} status={s} title={`결과 ${s}`} subTitle="설명" extra={<button type="button">확인</button>}>
            추가 내용
          </Result>
        ))}
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
