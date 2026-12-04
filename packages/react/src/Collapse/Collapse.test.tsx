import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Collapse, type CollapseItem } from './Collapse';

const items: CollapseItem[] = [
  { key: 'base', label: '기본 정보', children: '기본 정보 내용' },
  { key: 'history', label: '변경 이력', children: '변경 이력 내용', extra: <button type="button">이력 내려받기</button> },
  { key: 'lock', label: '권한 없음', children: '숨은 내용', disabled: true },
];

describe('Collapse', () => {
  it('처음 펼칠 패널만 보이고, 누르면 펼치고 onChange에 배열을 준다', async () => {
    const onChange = vi.fn();
    render(<Collapse items={items} defaultActiveKey="base" onChange={onChange} />);
    expect(screen.getByRole('button', { name: '기본 정보' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('기본 정보 내용')).toBeVisible();
    expect(screen.queryByText('변경 이력 내용')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '변경 이력' }));
    expect(onChange).toHaveBeenLastCalledWith(['base', 'history']);
    expect(screen.getByText('변경 이력 내용')).toBeVisible();
  });

  it('accordion이면 하나만 펼친다', async () => {
    const onChange = vi.fn();
    render(<Collapse items={items} accordion defaultActiveKey="base" onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '변경 이력' }));
    expect(onChange).toHaveBeenLastCalledWith(['history']);
    expect(screen.getByRole('button', { name: '기본 정보' })).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(screen.getByRole('button', { name: '변경 이력' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('제어 모드에서는 activeKey를 따른다', async () => {
    const onChange = vi.fn();
    render(<Collapse items={items} activeKey={['history']} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '기본 정보' }));
    expect(onChange).toHaveBeenLastCalledWith(['history', 'base']);
    expect(screen.getByRole('button', { name: '기본 정보' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('extra를 눌러도 접히거나 펼쳐지지 않는다', async () => {
    const onChange = vi.fn();
    render(<Collapse items={items} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: '이력 내려받기' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('비활성 패널은 펼칠 수 없고 제목 수준을 바꿀 수 있다', async () => {
    render(<Collapse items={items} headingLevel={4} />);
    const locked = screen.getByRole('button', { name: '권한 없음' });
    expect(locked).toBeDisabled();
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(3);
  });

  it('위·아래 화살표로 제목 사이를 옮긴다', async () => {
    render(<Collapse items={items} />);
    const user = userEvent.setup();
    await user.tab();
    expect(screen.getByRole('button', { name: '기본 정보' })).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: '변경 이력' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: '변경 이력' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Collapse items={items} defaultActiveKey={['base', 'history']} />);
    await expectNoA11yViolations(container);
  });
});
