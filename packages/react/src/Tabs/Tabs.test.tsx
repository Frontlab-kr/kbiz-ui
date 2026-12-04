import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Tabs, type TabItem } from './Tabs';

const items: TabItem[] = [
  { key: 'info', label: '기본정보', children: '기본정보 내용' },
  { key: 'trade', label: '거래내역', children: '거래내역 내용' },
  { key: 'file', label: '첨부파일', children: '첨부파일 내용', disabled: true },
  { key: 'memo', label: '메모', children: '메모 내용' },
];

describe('Tabs', () => {
  it('첫 탭이 선택되고 해당 내용만 보인다', () => {
    render(<Tabs items={items} aria-label="거래처 상세" />);
    expect(screen.getByRole('tab', { name: '기본정보' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('기본정보 내용');
  });

  it('클릭으로 탭을 바꾸고 onChange를 부른다', async () => {
    const onChange = vi.fn();
    render(<Tabs items={items} onChange={onChange} />);
    await userEvent.click(screen.getByRole('tab', { name: '거래내역' }));
    expect(onChange).toHaveBeenCalledWith('trade');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('거래내역 내용');
  });

  it('화살표 키로 이동하고 비활성 탭은 건너뛴다', async () => {
    render(<Tabs items={items} defaultActiveKey="trade" />);
    const user = userEvent.setup();
    await user.tab();
    expect(screen.getByRole('tab', { name: '거래내역' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: '메모' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: '메모' })).toHaveAttribute('aria-selected', 'true');
  });

  it('제어 모드에서는 activeKey를 따른다', async () => {
    const onChange = vi.fn();
    render(<Tabs items={items} activeKey="info" onChange={onChange} />);
    await userEvent.click(screen.getByRole('tab', { name: '메모' }));
    expect(onChange).toHaveBeenCalledWith('memo');
    expect(screen.getByRole('tab', { name: '기본정보' })).toHaveAttribute('aria-selected', 'true');
  });

  it('activationMode="manual"이면 Enter로 선택한다', async () => {
    render(<Tabs items={items} activationMode="manual" />);
    const user = userEvent.setup();
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: '거래내역' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: '거래내역' })).toHaveAttribute('aria-selected', 'false');
    await user.keyboard('{Enter}');
    expect(screen.getByRole('tab', { name: '거래내역' })).toHaveAttribute('aria-selected', 'true');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Tabs items={items} aria-label="거래처 상세" tabBarExtraContent={<button type="button">추가</button>} />);
    await expectNoA11yViolations(container);
  });
});
