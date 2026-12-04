import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Dialog } from '../Dialog';
import { FormField } from '../FormField';
import { Combobox, type ComboboxOption } from './Combobox';
import { defaultFilter } from './filter';

beforeAll(() => {
  const proto = window.HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.scrollIntoView ??= () => {};
});

const depts: ComboboxOption[] = [
  { value: 'D10', label: '경영지원팀' },
  { value: 'D20', label: '영업1팀' },
  { value: 'D21', label: '영업2팀' },
  { value: 'D30', label: '구매팀', disabled: true },
  { value: 'D40', label: 'IT개발팀' },
];

describe('defaultFilter', () => {
  it('대소문자·공백을 무시하고 포함 여부를 본다', () => {
    expect(defaultFilter('it', 'IT개발팀')).toBe(true);
    expect(defaultFilter('영업 1', '영업1팀')).toBe(true);
    expect(defaultFilter('개발', '경영지원팀')).toBe(false);
    expect(defaultFilter('', '아무거나')).toBe(true);
  });
});

describe('Combobox', () => {
  it('입력하면 목록을 거르고 Enter로 고른다', async () => {
    const onChange = vi.fn();
    render(<Combobox aria-label="부서" options={depts} onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: '부서' });
    await userEvent.type(input, '영업');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenCalledWith('D21');
    expect(input).toHaveValue('영업2팀');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('화살표로 이동하며 aria-activedescendant를 바꾸고 비활성 항목은 건너뛴다', async () => {
    render(<Combobox aria-label="부서" options={depts} />);
    const input = screen.getByRole('combobox');
    input.focus();
    await userEvent.keyboard('{ArrowDown}');
    const first = screen.getByRole('option', { name: '경영지원팀' });
    expect(input).toHaveAttribute('aria-activedescendant', first.id);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(input.getAttribute('aria-activedescendant')).toBe(screen.getByRole('option', { name: 'IT개발팀' }).id);
  });

  it('고르지 않고 나가면 이전 값으로 돌아간다', async () => {
    render(
      <>
        <Combobox aria-label="부서" options={depts} defaultValue="D10" />
        <button type="button">다음</button>
      </>,
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, '없는부서');
    expect(screen.getByText('검색 결과가 없습니다.')).toBeInTheDocument();
    await userEvent.tab();
    expect(input).toHaveValue('경영지원팀');
  });

  it('Esc로 닫고 검색어를 되돌린다', async () => {
    render(<Combobox aria-label="부서" options={depts} defaultValue="D20" />);
    const input = screen.getByRole('combobox');
    await userEvent.type(input, '개발');
    await userEvent.keyboard('{Escape}');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(input).toHaveValue('영업1팀');
  });

  it('한글 조합 중 Enter는 고르지 않는다', async () => {
    const onChange = vi.fn();
    render(<Combobox aria-label="부서" options={depts} onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await userEvent.type(input, '영업');
    fireEvent.compositionStart(input);
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 229 });
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.compositionEnd(input);
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('D20');
  });

  it('마우스로 고르고 지우기 버튼으로 비운다 (제어)', async () => {
    function Controlled() {
      const [v, setV] = useState<string | null>(null);
      return (
        <>
          <Combobox aria-label="부서" options={depts} value={v} onChange={setV} allowClear />
          <output>{String(v)}</output>
        </>
      );
    }
    render(<Controlled />);
    const input = screen.getByRole('combobox');
    await userEvent.click(input);
    await userEvent.click(screen.getByRole('option', { name: 'IT개발팀' }));
    expect(screen.getByRole('status')).toHaveTextContent('D40');
    await userEvent.click(screen.getByRole('button', { name: '선택 지우기' }));
    expect(screen.getByRole('status')).toHaveTextContent('null');
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
  });

  it('filterOption={false}면 거르지 않고 onSearch로 검색어를 알린다', async () => {
    const onSearch = vi.fn();
    render(<Combobox aria-label="거래처" options={depts} filterOption={false} onSearch={onSearch} />);
    await userEvent.type(screen.getByRole('combobox'), 'xyz');
    expect(onSearch).toHaveBeenLastCalledWith('xyz');
    expect(screen.getAllByRole('option')).toHaveLength(5);
  });

  it('FormField와 연결되고 name으로 값이 전송된다', () => {
    const { container } = render(
      <form>
        <FormField label="담당 부서" required help="부서명으로 검색">
          <Combobox options={depts} name="dept" defaultValue="D40" />
        </FormField>
      </form>,
    );
    const input = screen.getByRole('combobox', { name: '담당 부서' });
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(input).toHaveAccessibleDescription('부서명으로 검색');
    expect(new FormData(container.querySelector('form')!).get('dept')).toBe('D40');
  });

  it('접근성 위반이 없다 (열린 상태 포함)', async () => {
    const { container } = render(
      <FormField label="담당 부서">
        <Combobox options={depts} defaultValue="D10" allowClear />
      </FormField>,
    );
    await userEvent.click(screen.getByRole('combobox'));
    const listbox = screen.getByRole('listbox');
    expect(listbox).toHaveAccessibleName('담당 부서');
    await expectNoA11yViolations(container);
    await expectNoA11yViolations(listbox);
  });

  it('대화상자 안에서는 목록을 대화상자 안에 그리고, 골라도 대화상자가 닫히지 않는다', async () => {
    const onClose = vi.fn();
    const onChange = vi.fn();
    render(
      <Dialog open title="거래처 등록" onClose={onClose}>
        <Combobox aria-label="담당 부서" options={depts} onChange={onChange} />
      </Dialog>,
    );
    const dialog = screen.getByRole('dialog');
    await userEvent.click(screen.getByRole('combobox', { name: '담당 부서' }));
    const listbox = screen.getByRole('listbox');
    expect(dialog).toContainElement(listbox);
    await userEvent.click(screen.getByRole('option', { name: /영업2팀/ }));
    expect(onChange).toHaveBeenCalledWith('D21');
    expect(onClose).not.toHaveBeenCalled();
  });
});
