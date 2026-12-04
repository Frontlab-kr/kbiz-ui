import { render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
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

  describe('editable-card', () => {
    function Mdi({ onEdit = () => {} }: { onEdit?: (key: string | undefined, action: 'add' | 'remove') => void }) {
      const [tabs, setTabs] = useState<TabItem[]>([
        { key: 'home', label: '홈', closable: false },
        { key: 'a', label: '거래처 관리' },
        { key: 'b', label: '주문 관리' },
      ]);
      const [active, setActive] = useState('a');
      let seq = tabs.length;
      return (
        <Tabs
          type="editable-card"
          aria-label="열린 화면"
          items={tabs.map((t) => ({ ...t, children: `${t.label} 화면` }))}
          activeKey={active}
          onChange={setActive}
          onEdit={(key, action) => {
            onEdit(key, action);
            if (action === 'remove') setTabs((p) => p.filter((t) => t.key !== key));
            else {
              const k = `n${++seq}`;
              setTabs((p) => [...p, { key: k, label: `새 화면 ${seq}` }]);
              setActive(k);
            }
          }}
        />
      );
    }

    it('닫기 버튼으로 닫고, 열린 탭을 닫으면 이웃 탭이 선택된다', async () => {
      const onEdit = vi.fn();
      render(<Mdi onEdit={onEdit} />);
      expect(screen.queryByTitle('홈 닫기')).not.toBeInTheDocument();
      await userEvent.click(screen.getByTitle('거래처 관리 닫기'));
      expect(onEdit).toHaveBeenCalledWith('a', 'remove');
      expect(screen.queryByRole('tab', { name: '거래처 관리' })).not.toBeInTheDocument();
      expect(screen.getByRole('tab', { name: '주문 관리' })).toHaveAttribute('aria-selected', 'true');
    });

    it('탭에서 Delete로 닫고 포커스는 이웃 탭으로 간다', async () => {
      render(<Mdi />);
      const user = userEvent.setup();
      await user.tab();
      expect(screen.getByRole('tab', { name: '거래처 관리' })).toHaveFocus();
      await user.keyboard('{Delete}');
      await waitFor(() => expect(screen.getByRole('tab', { name: '주문 관리' })).toHaveFocus());
      expect(screen.getAllByRole('tab')).toHaveLength(2);
      // 닫을 수 없는 탭은 Delete가 무시된다.
      await user.keyboard('{ArrowLeft}');
      expect(screen.getByRole('tab', { name: '홈' })).toHaveFocus();
      await user.keyboard('{Delete}');
      expect(screen.getAllByRole('tab')).toHaveLength(2);
    });

    it('추가 버튼은 onEdit(undefined, "add")를 부른다', async () => {
      const onEdit = vi.fn();
      render(<Mdi onEdit={onEdit} />);
      await userEvent.click(screen.getByRole('button', { name: '탭 추가' }));
      expect(onEdit).toHaveBeenCalledWith(undefined, 'add');
      expect(screen.getByRole('tab', { name: /새 화면/ })).toHaveAttribute('aria-selected', 'true');
    });

    it('card 형은 닫기 버튼이 없고 closable=true인 항목만 닫는다', () => {
      render(<Tabs type="card" items={[{ key: 'a', label: '가' }, { key: 'b', label: '나', closable: true }]} />);
      expect(screen.getAllByTitle(/닫기/)).toHaveLength(1);
      expect(screen.getByRole('tab', { name: '나' })).toHaveAttribute('aria-keyshortcuts', 'Delete');
      expect(screen.queryByRole('button', { name: '탭 추가' })).not.toBeInTheDocument();
    });

    it('접근성 위반이 없다', async () => {
      const { container } = render(<Mdi />);
      await expectNoA11yViolations(container);
    });
  });
});
