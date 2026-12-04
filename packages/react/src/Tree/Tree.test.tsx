import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Tree, type TreeNode } from './Tree';

const data: TreeNode[] = [
  {
    key: 'sys',
    title: '시스템 관리',
    children: [
      { key: 'user', title: '사용자 관리' },
      { key: 'role', title: '권한 관리' },
      { key: 'log', title: '접속 기록', disabled: true },
    ],
  },
  {
    key: 'biz',
    title: '업무',
    children: [
      { key: 'order', title: '주문 관리', children: [{ key: 'order-list', title: '주문 목록' }] },
      { key: 'bill', title: '정산' },
    ],
  },
  { key: 'board', title: '게시판' },
];

const item = (name: string) => screen.getByRole('treeitem', { name });

describe('Tree', () => {
  it('트리 역할과 펼침 상태를 알리고, 펼친 노드만 보인다', () => {
    render(<Tree aria-label="메뉴" treeData={data} defaultExpandedKeys={['sys']} />);
    expect(screen.getByRole('tree', { name: '메뉴' })).toBeInTheDocument();
    expect(item('시스템 관리')).toHaveAttribute('aria-expanded', 'true');
    expect(item('업무')).toHaveAttribute('aria-expanded', 'false');
    expect(item('게시판')).not.toHaveAttribute('aria-expanded');
    expect(item('사용자 관리')).toHaveAttribute('aria-level', '2');
    expect(screen.queryByRole('treeitem', { name: '정산' })).toBeNull();
    expect(screen.getAllByRole('group')).toHaveLength(1);
  });

  it('roving tabindex: Tab 한 번에 들어가고 나온다', async () => {
    render(
      <>
        <Tree aria-label="메뉴" treeData={data} />
        <button type="button">다음</button>
      </>,
    );
    await userEvent.tab();
    expect(item('시스템 관리')).toHaveFocus();
    expect(screen.getAllByRole('treeitem').filter((el) => el.tabIndex === 0)).toHaveLength(1);
    await userEvent.tab();
    expect(screen.getByRole('button', { name: '다음' })).toHaveFocus();
  });

  it('방향키·Home·End·*로 움직이고 펼치고 접는다', async () => {
    const onExpand = vi.fn();
    render(<Tree aria-label="메뉴" treeData={data} onExpand={onExpand} />);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    expect(item('시스템 관리')).toHaveAttribute('aria-expanded', 'true');
    expect(onExpand).toHaveBeenLastCalledWith(['sys'], expect.objectContaining({ expanded: true }));
    await userEvent.keyboard('{ArrowRight}');
    expect(item('사용자 관리')).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(item('접속 기록')).toHaveFocus(); // 비활성도 포커스는 받는다
    await userEvent.keyboard('{ArrowDown}');
    expect(item('업무')).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}{ArrowLeft}');
    expect(item('시스템 관리')).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(item('시스템 관리')).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{End}');
    expect(item('게시판')).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(item('시스템 관리')).toHaveFocus();
    await userEvent.keyboard('*');
    expect(item('업무')).toHaveAttribute('aria-expanded', 'true');
    expect(item('시스템 관리')).toHaveAttribute('aria-expanded', 'true');
  });

  it('글자를 치면 그 글자로 시작하는 노드로 간다', async () => {
    render(<Tree aria-label="메뉴" treeData={data} />);
    await userEvent.tab();
    await userEvent.keyboard('게');
    expect(item('게시판')).toHaveFocus();
  });

  it('Enter·클릭으로 선택하고, 다시 누르면 선택이 풀린다', async () => {
    const onSelect = vi.fn();
    render(<Tree aria-label="부서" treeData={data} defaultExpandAll onSelect={onSelect} />);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(item('사용자 관리')).toHaveAttribute('aria-selected', 'true');
    expect(onSelect).toHaveBeenLastCalledWith(['user'], expect.objectContaining({ selected: true }));
    await userEvent.click(screen.getByText('정산'));
    expect(item('정산')).toHaveAttribute('aria-selected', 'true');
    expect(item('사용자 관리')).toHaveAttribute('aria-selected', 'false');
    await userEvent.click(screen.getByText('정산'));
    expect(onSelect).toHaveBeenLastCalledWith([], expect.objectContaining({ selected: false }));
    await userEvent.click(screen.getByText('접속 기록'));
    expect(item('접속 기록')).toHaveAttribute('aria-selected', 'false');
  });

  it('체크는 부모-자식이 연동되고 일부 선택은 mixed다', async () => {
    const onCheck = vi.fn();
    render(<Tree aria-label="권한" treeData={data} checkable defaultExpandAll onCheck={onCheck} />);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown} ');
    expect(item('사용자 관리')).toHaveAttribute('aria-checked', 'true');
    expect(item('시스템 관리')).toHaveAttribute('aria-checked', 'mixed');
    expect(onCheck).toHaveBeenLastCalledWith(['user'], expect.objectContaining({ checked: true, halfCheckedKeys: ['sys'] }));
    await userEvent.keyboard('{ArrowDown} ');
    // 비활성 자식은 빼고 계산한다
    expect(item('시스템 관리')).toHaveAttribute('aria-checked', 'true');
    await userEvent.keyboard('{Home} ');
    expect(item('사용자 관리')).toHaveAttribute('aria-checked', 'false');
    expect(item('권한 관리')).toHaveAttribute('aria-checked', 'false');
    // 부모를 체크하면 하위가 모두 체크된다
    await userEvent.click(item('업무').querySelector('[class*="check"]')!);
    expect(onCheck).toHaveBeenLastCalledWith(
      expect.arrayContaining(['biz', 'order', 'order-list', 'bill']),
      expect.objectContaining({ checked: true }),
    );
    expect(item('주문 목록')).toHaveAttribute('aria-checked', 'true');
  });

  it('제어형 checkedKeys는 부모 키만 줘도 하위가 체크된다', async () => {
    function Controlled() {
      const [keys, setKeys] = useState<string[]>(['biz']);
      return (
        <>
          <Tree aria-label="권한" treeData={data} checkable selectable={false} defaultExpandAll checkedKeys={keys} onCheck={setKeys} />
          <output>{keys.join(',')}</output>
        </>
      );
    }
    render(<Controlled />);
    expect(item('정산')).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(screen.getByText('정산'));
    expect(item('업무')).toHaveAttribute('aria-checked', 'mixed');
    expect(screen.getByRole('status')).toHaveTextContent('order,order-list');
    expect(item('정산')).toHaveFocus();
    await userEvent.keyboard('{Home}{ArrowDown}{Enter}'); // selectable=false면 Enter도 체크
    expect(item('사용자 관리')).toHaveAttribute('aria-checked', 'true');
  });

  it('제어형 expandedKeys를 따른다', async () => {
    function Controlled() {
      const [keys, setKeys] = useState<string[]>([]);
      return (
        <>
          <button type="button" onClick={() => setKeys(['sys', 'biz', 'order'])}>
            모두 펼치기
          </button>
          <Tree aria-label="메뉴" treeData={data} expandedKeys={keys} onExpand={setKeys} />
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole('button', { name: '모두 펼치기' }));
    expect(item('주문 목록')).toBeInTheDocument();
  });

  it('펼침 표시를 누르면 펼치고, 높이를 주면 스크롤 영역이 된다', async () => {
    render(<Tree aria-label="메뉴" treeData={data} height={200} showLine />);
    const tree = screen.getByRole('tree');
    expect(tree).toHaveStyle({ height: '200px' });
    await userEvent.click(item('업무').querySelector('[class*="switcher"]')!);
    expect(item('업무')).toHaveAttribute('aria-expanded', 'true');
    expect(item('업무')).toHaveFocus();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Tree aria-label="메뉴" treeData={data} defaultExpandAll />
        <Tree aria-label="권한" treeData={data} checkable multiple defaultExpandAll defaultCheckedKeys={['user']} showLine />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
