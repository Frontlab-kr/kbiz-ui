import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Transfer, type TransferItem } from './Transfer';

const users: TransferItem[] = [
  { key: 'u1', title: '김민준', description: '영업팀' },
  { key: 'u2', title: '이서연', description: '인사팀' },
  { key: 'u3', title: '박지호', description: '영업팀' },
  { key: 'u4', title: '최수아', description: '재무팀', disabled: true },
];

const left = () => screen.getByRole('group', { name: '전체' });
const right = () => screen.getByRole('group', { name: '선택됨' });
const toRight = () => screen.getByRole('button', { name: '선택한 항목을 오른쪽으로 이동' });
const toLeft = () => screen.getByRole('button', { name: '선택한 항목을 왼쪽으로 이동' });

describe('Transfer', () => {
  it('체크한 항목을 오른쪽으로 옮기고 결과를 알린다', async () => {
    const onChange = vi.fn();
    render(<Transfer aria-label="그룹 배정" dataSource={users} onChange={onChange} />);
    expect(toRight()).toBeDisabled();
    await userEvent.click(within(left()).getByRole('checkbox', { name: /김민준/ }));
    await userEvent.click(within(left()).getByRole('checkbox', { name: /박지호/ }));
    expect(left()).toHaveTextContent('2개 선택됨');
    await userEvent.click(toRight());
    expect(onChange).toHaveBeenCalledWith(['u1', 'u3'], 'right', ['u1', 'u3']);
    expect(within(right()).getAllByRole('listitem')).toHaveLength(2);
    expect(within(left()).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('status')).toHaveTextContent('2개를 선택됨으로 옮겼습니다');
    expect(toRight()).toBeDisabled();
    await waitFor(() => expect(within(left()).getByRole('checkbox', { name: '전체 전체 선택' })).toHaveFocus());
  });

  it('전체 선택은 비활성 항목을 빼고, 일부 선택이면 mixed다', async () => {
    render(<Transfer dataSource={users} defaultTargetKeys={['u2']} />);
    const all = within(left()).getByRole('checkbox', { name: '전체 전체 선택' });
    await userEvent.click(within(left()).getByRole('checkbox', { name: /김민준/ }));
    expect(all).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(all);
    expect(all).toHaveAttribute('aria-checked', 'true');
    expect(within(left()).getByRole('checkbox', { name: /최수아/ })).not.toBeChecked();
    await userEvent.click(toRight());
    expect(screen.getByRole('status')).toHaveTextContent('2개를 선택됨으로 옮겼습니다');
    await userEvent.click(within(right()).getByRole('checkbox', { name: /이서연/ }));
    await userEvent.click(toLeft());
    expect(screen.getByRole('status')).toHaveTextContent('1개를 전체로 옮겼습니다');
  });

  it('검색으로 거르고, 결과가 없으면 안내한다', async () => {
    render(<Transfer dataSource={users} showSearch />);
    const search = within(left()).getByRole('searchbox', { name: '전체 검색' });
    await userEvent.type(search, '영업');
    expect(within(left()).getAllByRole('listitem')).toHaveLength(2);
    await userEvent.click(within(left()).getByRole('checkbox', { name: '전체 전체 선택' }));
    await userEvent.click(toRight());
    expect(within(right()).getAllByRole('listitem')).toHaveLength(2);
    expect(left()).toHaveTextContent('검색 결과가 없습니다');
    expect(right()).not.toHaveTextContent('항목이 없습니다');
  });

  it('제어형 targetKeys와 render·titles를 따른다', async () => {
    function Controlled() {
      const [keys, setKeys] = useState(['u1']);
      return (
        <>
          <Transfer
            dataSource={users}
            titles={['미배정', '배정']}
            targetKeys={keys}
            onChange={setKeys}
            render={(it) => `${it.title} (${it.description})`}
          />
          <output>{keys.join(',')}</output>
        </>
      );
    }
    render(<Controlled />);
    const r = screen.getByRole('group', { name: '배정' });
    expect(r).toHaveTextContent('김민준 (영업팀)');
    await userEvent.click(within(r).getByRole('checkbox', { name: '김민준 (영업팀)' }));
    await userEvent.click(toLeft());
    expect(screen.getByText('1개를 미배정으로 옮겼습니다')).toBeInTheDocument();
    expect(r).toHaveTextContent('항목이 없습니다');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Transfer aria-label="권한 부여" dataSource={users} defaultTargetKeys={['u3']} showSearch />);
    await expectNoA11yViolations(container);
  });
});
