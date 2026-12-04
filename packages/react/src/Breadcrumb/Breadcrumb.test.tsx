import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Breadcrumb } from './Breadcrumb';

describe('Breadcrumb', () => {
  it('nav "현재 위치" 안의 순서 목록이고, 마지막 항목은 링크가 아닌 현재 위치다', () => {
    render(<Breadcrumb items={[{ title: '홈', href: '/' }, { title: '영업관리', href: '/sales' }, { title: '거래처 관리', href: '/x' }]} />);
    const nav = screen.getByRole('navigation', { name: '현재 위치' });
    expect(within(nav).getAllByRole('listitem')).toHaveLength(3);
    expect(within(nav).getAllByRole('link')).toHaveLength(2);
    expect(screen.getByText('거래처 관리')).toHaveAttribute('aria-current', 'page');
  });

  it('href 없이 onClick만 있으면 버튼이 된다', async () => {
    const onClick = vi.fn();
    render(<Breadcrumb items={[{ title: '영업관리', onClick }, { title: '거래처 관리' }]} />);
    await userEvent.click(screen.getByRole('button', { name: '영업관리' }));
    expect(onClick).toHaveBeenCalled();
  });

  it('구분자는 읽히지 않고 바꿀 수 있다', () => {
    render(<Breadcrumb separator="/" items={[{ title: '영업관리' }, { title: '거래처 관리' }]} />);
    const sep = screen.getByText('/');
    expect(sep).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('navigation')).toHaveAccessibleName('현재 위치');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <Breadcrumb items={[{ title: '홈', href: '/' }, { title: '영업관리', onClick: () => {} }, { title: '거래처 관리' }]} />,
    );
    await expectNoA11yViolations(container);
  });
});
