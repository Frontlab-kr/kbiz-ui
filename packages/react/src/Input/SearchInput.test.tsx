import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { PasswordInput } from './PasswordInput';
import { SearchInput } from './SearchInput';

describe('SearchInput', () => {
  it('Enter와 돋보기 버튼으로 검색한다', async () => {
    const onSearch = vi.fn();
    render(<SearchInput aria-label="거래처 검색" onSearch={onSearch} />);
    const box = screen.getByRole('searchbox', { name: '거래처 검색' });
    await userEvent.type(box, '한빛{Enter}');
    expect(onSearch).toHaveBeenLastCalledWith('한빛', expect.anything());
    await userEvent.click(screen.getByRole('button', { name: '검색' }));
    expect(onSearch).toHaveBeenCalledTimes(2);
    expect(box).toHaveFocus();
  });

  it('한글 조합 중 Enter는 검색하지 않는다', () => {
    const onSearch = vi.fn();
    render(<SearchInput aria-label="거래처 검색" onSearch={onSearch} />);
    const box = screen.getByRole('searchbox');
    fireEvent.keyDown(box, { key: 'Enter', keyCode: 229 });
    fireEvent.keyDown(box, { key: 'Enter', isComposing: true });
    expect(onSearch).not.toHaveBeenCalled();
    fireEvent.keyDown(box, { key: 'Enter', keyCode: 13 });
    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('enterButton은 조회 버튼을 붙이고, 처리 중에는 검색하지 않는다', async () => {
    const onSearch = vi.fn();
    const { rerender } = render(<SearchInput aria-label="사번" enterButton defaultValue="A001" onSearch={onSearch} />);
    await userEvent.click(screen.getByRole('button', { name: '조회' }));
    expect(onSearch).toHaveBeenCalledWith('A001', expect.anything());
    rerender(<SearchInput aria-label="사번" enterButton defaultValue="A001" onSearch={onSearch} loading />);
    expect(screen.getByRole('button', { name: '조회' })).toHaveAttribute('aria-busy', 'true');
    await userEvent.type(screen.getByRole('searchbox'), '{Enter}');
    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <FormField label="거래처">
          <SearchInput />
        </FormField>
        <FormField label="사번">
          <SearchInput enterButton loading />
        </FormField>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('PasswordInput', () => {
  it('보기 버튼으로 글자를 보이고 숨긴다', async () => {
    const onVisibleChange = vi.fn();
    render(<PasswordInput aria-label="비밀번호" defaultValue="secret" onVisibleChange={onVisibleChange} />);
    const input = screen.getByLabelText('비밀번호', { selector: 'input' });
    const toggle = screen.getByRole('button', { name: '비밀번호 보기' });
    expect(input).toHaveAttribute('type', 'password');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    expect(input).toHaveAttribute('type', 'text');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(onVisibleChange).toHaveBeenCalledWith(true);
  });

  it('visibilityToggle={false}면 버튼이 없다', () => {
    render(<PasswordInput aria-label="비밀번호" visibilityToggle={false} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="비밀번호" required>
        <PasswordInput autoComplete="current-password" />
      </FormField>,
    );
    await expectNoA11yViolations(container);
  });
});
