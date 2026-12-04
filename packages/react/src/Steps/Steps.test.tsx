import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Steps, type StepItem } from './Steps';

const items: StepItem[] = [
  { title: '등록', description: '김민준 · 12.01' },
  { title: '팀장 승인' },
  { title: '완료' },
];

describe('Steps', () => {
  it('순서 목록이고 현재 단계에 aria-current="step", 상태를 글자로도 알린다', () => {
    render(<Steps items={items} current={1} />);
    const list = screen.getByRole('list', { name: '진행 단계' });
    const steps = within(list).getAllByRole('listitem');
    expect(list.tagName).toBe('OL');
    expect(steps[1]).toHaveAttribute('aria-current', 'step');
    expect(steps[0]).toHaveTextContent('등록 (완료)');
    expect(steps[1]).toHaveTextContent('팀장 승인 (진행 중)');
    expect(steps[2]).toHaveTextContent('완료 (대기)');
  });

  it('status="error"면 현재 단계가 오류가 된다', () => {
    render(<Steps items={items} current={1} status="error" />);
    expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('팀장 승인 (오류)');
  });

  it('항목의 status가 우선한다', () => {
    render(<Steps items={[{ title: '반려', status: 'error' }, { title: '재상신' }]} current={1} />);
    expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('반려 (오류)');
  });

  it('onChange가 있으면 단계를 눌러 이동하고, 비활성 단계는 누를 수 없다', async () => {
    const onChange = vi.fn();
    render(<Steps items={[...items.slice(0, 2), { title: '완료', disabled: true }]} current={1} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: /등록/ }));
    expect(onChange).toHaveBeenCalledWith(0);
    expect(screen.getByRole('button', { name: /^완료/ })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: /팀장 승인/ }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('onChange가 없으면 버튼이 없다', () => {
    render(<Steps items={items} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Steps items={items} current={1} />
        <Steps items={items} current={2} status="error" direction="vertical" size="small" onChange={() => {}} aria-label="결재 단계" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
