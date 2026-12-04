import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Button } from '../Button';
import { Alert } from './Alert';

describe('Alert', () => {
  it('제목·설명과 종류 이름을 함께 읽는다(색만으로 구분하지 않음)', () => {
    render(<Alert type="warning" title="마감 임박" description="12월 31일까지 정산을 마쳐야 합니다." />);
    expect(screen.getByText('주의:')).toBeInTheDocument();
    expect(screen.getByText('마감 임박')).toBeInTheDocument();
    expect(screen.getByText('12월 31일까지 정산을 마쳐야 합니다.')).toBeInTheDocument();
  });

  it('기본은 role이 없고, live면 오류·주의는 alert, 나머지는 status', () => {
    const { rerender } = render(<Alert title="안내" />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    rerender(<Alert type="error" live title="저장 실패" />);
    expect(screen.getByRole('alert')).toHaveTextContent('저장 실패');
    rerender(<Alert type="success" live title="저장 완료" />);
    expect(screen.getByRole('status')).toHaveTextContent('저장 완료');
  });

  it('닫기 버튼을 누르면 사라진다(preventDefault면 남는다)', async () => {
    const onClose = vi.fn();
    const { rerender } = render(<Alert closable onClose={onClose} title="공지" />);
    await userEvent.click(screen.getByRole('button', { name: '안내 닫기' }));
    expect(onClose).toHaveBeenCalled();
    expect(screen.queryByText('공지')).not.toBeInTheDocument();
    rerender(<Alert key="2" closable onClose={(e) => e.preventDefault()} title="남는 공지" />);
    await userEvent.click(screen.getByRole('button', { name: '안내 닫기' }));
    expect(screen.getByText('남는 공지')).toBeInTheDocument();
  });

  it('children도 설명으로 쓴다', () => {
    render(<Alert>본문만 있는 안내</Alert>);
    expect(screen.getByText('본문만 있는 안내')).toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <div>
        {(['info', 'success', 'warning', 'error'] as const).map((t) => (
          <Alert key={t} type={t} title={t} description="설명" closable action={<Button size="small">자세히</Button>} />
        ))}
        <Alert type="error" live title="저장 실패" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
