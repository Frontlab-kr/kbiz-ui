import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { getPageItems, Pagination } from './Pagination';

describe('getPageItems', () => {
  it('7쪽 이하는 모두 보인다', () => {
    expect(getPageItems(1, 5)).toEqual([1, 2, 3, 4, 5]);
  });
  it('앞·뒤·가운데에서 줄임표 위치', () => {
    expect(getPageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'next-ellipsis', 20]);
    expect(getPageItems(10, 20)).toEqual([1, 'prev-ellipsis', 8, 9, 10, 11, 12, 'next-ellipsis', 20]);
    expect(getPageItems(20, 20)).toEqual([1, 'prev-ellipsis', 16, 17, 18, 19, 20]);
  });
});

describe('Pagination', () => {
  it('페이지 버튼과 이전·다음·처음·마지막으로 이동한다', async () => {
    const onChange = vi.fn();
    render(<Pagination total={95} defaultPageSize={10} onChange={onChange} />);
    const nav = screen.getByRole('navigation', { name: '페이지 이동' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1 페이지' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: '이전 페이지' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '처음 페이지' })).toBeDisabled();

    await userEvent.click(screen.getByRole('button', { name: '3 페이지' }));
    expect(onChange).toHaveBeenLastCalledWith(3, 10);
    expect(screen.getByRole('button', { name: '3 페이지' })).toHaveAttribute('aria-current', 'page');

    await userEvent.click(screen.getByRole('button', { name: '다음 페이지' }));
    expect(onChange).toHaveBeenLastCalledWith(4, 10);
    await userEvent.click(screen.getByRole('button', { name: '마지막 페이지' }));
    expect(onChange).toHaveBeenLastCalledWith(10, 10);
    expect(screen.getByRole('button', { name: '다음 페이지' })).toBeDisabled();
  });

  it('제어 모드', async () => {
    function Controlled() {
      const [page, setPage] = useState(2);
      return (
        <>
          <Pagination current={page} pageSize={20} total={200} onChange={setPage} />
          <output>{page}</output>
        </>
      );
    }
    render(<Controlled />);
    expect(screen.getByRole('button', { name: '2 페이지' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: '이전 페이지' }));
    expect(screen.getByRole('button', { name: '1 페이지' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('1', { selector: 'output' })).toBeInTheDocument();
  });

  it('전체 건수·페이지당 건수·바로 가기', async () => {
    const onChange = vi.fn();
    render(<Pagination total={1234} defaultCurrent={3} defaultPageSize={20} showTotal showSizeChanger showQuickJumper onChange={onChange} />);
    expect(screen.getByText('총 1,234건')).toBeInTheDocument();

    // 3페이지(41~60번째)에서 50건씩으로 바꾸면 41번째가 들어 있는 1페이지로 간다.
    await userEvent.selectOptions(screen.getByRole('combobox', { name: '페이지당 건수' }), '50');
    expect(onChange).toHaveBeenLastCalledWith(1, 50);

    const jumper = screen.getByRole('textbox', { name: /이동할 페이지/ });
    await userEvent.type(jumper, '7{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(7, 50);
    await userEvent.type(jumper, '999{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(25, 50);
  });

  it('showTotal 함수는 보이는 범위를 받는다', () => {
    render(<Pagination total={45} defaultCurrent={3} showTotal={(t, [a, b]) => `${a}-${b} / ${t}`} />);
    expect(screen.getByText('21-30 / 45')).toBeInTheDocument();
  });

  it('간단 모드', async () => {
    const onChange = vi.fn();
    render(<Pagination simple total={200} onChange={onChange} />);
    const input = screen.getByRole('textbox', { name: '페이지 번호 (전체 20페이지)' });
    await userEvent.clear(input);
    await userEvent.type(input, '5{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(5, 10);
    expect(screen.queryByRole('button', { name: '처음 페이지' })).not.toBeInTheDocument();
  });

  it('한 페이지면 숨길 수 있다', () => {
    const { container } = render(<Pagination total={5} hideOnSinglePage />);
    expect(container).toBeEmptyDOMElement();
  });

  it('전체 0건이어도 1페이지로 보인다', () => {
    render(<Pagination total={0} showTotal />);
    expect(screen.getByText('총 0건')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '다음 페이지' })).toBeDisabled();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Pagination total={500} defaultCurrent={10} showTotal showSizeChanger showQuickJumper />);
    await expectNoA11yViolations(container);
  });
});
