import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FormField, Input } from '@kbiz-ui/react';
import { expectNoA11yViolations } from '../../test/axe';
import { SearchPanel } from './SearchPanel';

function Fields({ onSearch = vi.fn(), collapsible = false }: { onSearch?: () => void; collapsible?: boolean }) {
  const [name, setName] = useState('');
  return (
    <SearchPanel onSearch={onSearch} onReset={() => setName('')} columns={2} collapsible={collapsible}>
      <FormField label="거래처명" layout="horizontal">
        <Input value={name} onChange={(e) => setName(e.target.value)} />
      </FormField>
      <FormField label="담당자" layout="horizontal">
        <Input />
      </FormField>
      <SearchPanel.Item span={2}>
        <FormField label="비고" layout="horizontal">
          <Input />
        </FormField>
      </SearchPanel.Item>
    </SearchPanel>
  );
}

describe('SearchPanel', () => {
  it('검색 영역이고, 입력에서 Enter를 누르면 조회한다', async () => {
    const onSearch = vi.fn();
    render(<Fields onSearch={onSearch} />);
    expect(screen.getByRole('search', { name: '조회조건' })).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('거래처명'), '한빛{Enter}');
    expect(onSearch).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole('button', { name: '조회' }));
    expect(onSearch).toHaveBeenCalledTimes(2);
  });

  it('초기화는 onReset을 부르고 조회하지 않는다', async () => {
    const onSearch = vi.fn();
    render(<Fields onSearch={onSearch} />);
    const input = screen.getByLabelText('거래처명');
    await userEvent.type(input, '한빛');
    await userEvent.click(screen.getByRole('button', { name: '초기화' }));
    expect(input).toHaveValue('');
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('접으면 첫 줄만 보이고, 펼치면 나머지도 보인다', async () => {
    render(<Fields collapsible />);
    const toggle = screen.getByRole('button', { name: '상세 조건 펼치기' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById(toggle.getAttribute('aria-controls')!)).toBeInTheDocument();
    expect(screen.getByLabelText('비고')).not.toBeVisible(); // 값 유지를 위해 숨기기만 한다
    expect(screen.getByLabelText('담당자')).toBeVisible();
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: '상세 조건 접기' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByLabelText('비고')).toBeVisible();
  });

  it('loading 중에는 다시 조회하지 않는다', async () => {
    const onSearch = vi.fn();
    render(
      <SearchPanel onSearch={onSearch} loading>
        <FormField label="거래처명">
          <Input />
        </FormField>
      </SearchPanel>,
    );
    await userEvent.type(screen.getByLabelText('거래처명'), '가{Enter}');
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Fields collapsible />);
    await expectNoA11yViolations(container);
  });
});
