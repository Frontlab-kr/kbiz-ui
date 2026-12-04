import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { Select, type SelectOption } from './Select';

// jsdom에 없는 API (Radix Select가 쓴다)
beforeAll(() => {
  const proto = window.HTMLElement.prototype as unknown as Record<string, unknown>;
  proto.hasPointerCapture ??= () => false;
  proto.setPointerCapture ??= () => {};
  proto.releasePointerCapture ??= () => {};
  proto.scrollIntoView ??= () => {};
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

const options: SelectOption[] = [
  { value: 'buy', label: '매입처' },
  { value: 'sell', label: '매출처' },
  { value: 'both', label: '매입·매출' },
  { value: 'stop', label: '거래 중지', disabled: true },
];

describe('Select', () => {
  it('키보드로 열고 골라 값을 넘긴다', async () => {
    const onChange = vi.fn();
    render(<Select aria-label="거래처 구분" options={options} onChange={onChange} />);
    const trigger = screen.getByRole('combobox', { name: '거래처 구분' });
    expect(trigger).toHaveTextContent('선택');
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('option', { name: '매출처' }));
    expect(onChange).toHaveBeenCalledWith('sell');
    expect(trigger).toHaveTextContent('매출처');
  });

  it('비활성 항목은 고를 수 없다', async () => {
    render(<Select aria-label="구분" options={options} />);
    screen.getByRole('combobox').focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('option', { name: '거래 중지' })).toHaveAttribute('aria-disabled', 'true');
  });

  it('제어 컴포넌트와 지우기', async () => {
    function Controlled() {
      const [v, setV] = useState<string | null>('buy');
      return (
        <>
          <Select aria-label="구분" options={options} value={v} onChange={setV} allowClear />
          <output>{String(v)}</output>
        </>
      );
    }
    render(<Controlled />);
    expect(screen.getByRole('combobox')).toHaveTextContent('매입처');
    await userEvent.click(screen.getByRole('button', { name: '선택 지우기' }));
    expect(screen.getByRole('status')).toHaveTextContent('null');
    expect(screen.getByRole('combobox')).toHaveTextContent('선택');
    expect(screen.queryByRole('button', { name: '선택 지우기' })).not.toBeInTheDocument();
  });

  it('FormField와 연결된다', () => {
    render(
      <FormField label="결제 조건" required error="필수 선택입니다.">
        <Select options={options} />
      </FormField>,
    );
    const trigger = screen.getByRole('combobox', { name: '결제 조건' });
    expect(trigger).toHaveAttribute('aria-required', 'true');
    expect(trigger).toHaveAttribute('aria-invalid', 'true');
    expect(trigger).toHaveAccessibleDescription('필수 선택입니다.');
  });

  it('disabled면 열리지 않는다', () => {
    render(<Select aria-label="구분" options={options} disabled />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('name을 주면 폼으로 값이 전송된다', () => {
    const { container } = render(
      <form>
        <Select aria-label="구분" name="type" options={options} defaultValue="both" />
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).get('type')).toBe('both');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="거래처 구분">
        <Select options={options} defaultValue="buy" allowClear />
      </FormField>,
    );
    await expectNoA11yViolations(container);
    screen.getByRole('combobox').focus();
    await userEvent.keyboard('{Enter}');
    await expectNoA11yViolations(screen.getByRole('listbox'));
  });
});

const managers: SelectOption[] = [
  { value: 'E1', label: '김민준' },
  { value: 'E2', label: '이서연' },
  { value: 'E3', label: '박지호' },
  { value: 'E4', label: '최수아', disabled: true },
  { value: 'E5', label: '정도윤' },
];

describe('Select mode="multiple"', () => {
  it('여러 개를 고르고, 목록은 열린 채로 두며 선택지 순서대로 넘긴다', async () => {
    const onChange = vi.fn();
    render(<Select mode="multiple" aria-label="담당자" options={managers} onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: '담당자' });
    await userEvent.click(input);
    const listbox = screen.getByRole('listbox');
    expect(listbox).toHaveAttribute('aria-multiselectable', 'true');
    await userEvent.click(screen.getByRole('option', { name: '정도윤' }));
    await userEvent.click(screen.getByRole('option', { name: '김민준' }));
    expect(onChange).toHaveBeenLastCalledWith(['E1', 'E5']);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: '김민준' })).toHaveAttribute('aria-selected', 'true');
    // 다시 누르면 뺀다
    await userEvent.click(screen.getByRole('option', { name: '김민준' }));
    expect(onChange).toHaveBeenLastCalledWith(['E5']);
  });

  it('키보드: 방향키로 옮기고 Enter·Space로 넣고 빼며, Backspace는 마지막 태그를 뺀다', async () => {
    const onChange = vi.fn();
    render(<Select mode="multiple" aria-label="담당자" options={managers} defaultValue={['E2']} onChange={onChange} />);
    const input = screen.getByRole('combobox');
    input.focus();
    await userEvent.keyboard('{ArrowDown}'); // 열면서 고른 항목(이서연)에
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: '이서연' }).id);
    await userEvent.keyboard('{ArrowDown}{Enter}'); // 박지호
    expect(onChange).toHaveBeenLastCalledWith(['E2', 'E3']);
    await userEvent.keyboard('{ArrowDown}'); // 최수아(비활성)는 건너뛰고 정도윤
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: '정도윤' }).id);
    await userEvent.keyboard(' ');
    expect(onChange).toHaveBeenLastCalledWith(['E2', 'E3', 'E5']);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    await userEvent.keyboard('{Backspace}');
    expect(onChange).toHaveBeenLastCalledWith(['E2', 'E3']);
    expect(input).toHaveAccessibleDescription('2개 선택: 이서연, 박지호');
  });

  it('태그 빼기 버튼과 maxTagCount(+N)', async () => {
    const onChange = vi.fn();
    render(<Select mode="multiple" aria-label="담당자" options={managers} defaultValue={['E1', 'E2', 'E3']} maxTagCount={1} onChange={onChange} />);
    expect(screen.getByText('김민준')).toBeInTheDocument();
    expect(screen.queryByText('이서연')).not.toBeInTheDocument();
    expect(screen.getByText('+2')).toHaveAttribute('title', '이서연, 박지호');
    await userEvent.click(screen.getByRole('button', { name: '김민준 빼기' }));
    expect(onChange).toHaveBeenLastCalledWith(['E2', 'E3']);
  });

  it('제어 값·지우기·폼 전송', async () => {
    function Controlled() {
      const [v, setV] = useState<string[]>(['E1', 'E3']);
      return (
        <form aria-label="폼">
          <Select mode="multiple" aria-label="담당자" name="managers" options={managers} value={v} onChange={setV} allowClear />
          <output>{v.join(',')}</output>
        </form>
      );
    }
    render(<Controlled />);
    expect(new FormData(screen.getByRole('form')).getAll('managers')).toEqual(['E1', 'E3']);
    await userEvent.click(screen.getByRole('button', { name: '선택 지우기' }));
    expect(screen.getByRole('status')).toHaveTextContent('');
    expect(new FormData(screen.getByRole('form')).getAll('managers')).toEqual([]);
  });

  it('검색과 함께 쓰면 거르고, 고르면 검색어를 비운다', async () => {
    const onChange = vi.fn();
    render(<Select mode="multiple" showSearch aria-label="담당자" options={managers} onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await userEvent.type(input, '지호');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(['E3']);
    expect(input).toHaveValue('');
    expect(screen.getAllByRole('option')).toHaveLength(5);
  });

  it('FormField와 연결되고 접근성 위반이 없다(열린 상태 포함)', async () => {
    const { container } = render(
      <FormField label="담당자" required error="한 명 이상 고르세요.">
        <Select mode="multiple" options={managers} defaultValue={['E1']} allowClear />
      </FormField>,
    );
    const input = screen.getByRole('combobox', { name: '담당자' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(/한 명 이상 고르세요\./);
    await expectNoA11yViolations(container);
    await userEvent.click(input);
    await expectNoA11yViolations(screen.getByRole('listbox'));
  });
});

describe('Select showSearch', () => {
  it('글자로 거르고 Enter로 고르면 닫힌다', async () => {
    const onChange = vi.fn();
    render(<Select showSearch aria-label="담당자" options={managers} onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await userEvent.type(input, '서연');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('E2');
    expect(input).toHaveValue('이서연');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('한글 조합 중 Enter는 고르지 않는다', async () => {
    const onChange = vi.fn();
    render(<Select showSearch aria-label="담당자" options={managers} onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await userEvent.type(input, '정');
    fireEvent.compositionStart(input);
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 229 });
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.compositionEnd(input);
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('E5');
  });

  it('고르지 않고 나가면 이전 값 이름으로 돌아가고, 결과가 없으면 안내한다', async () => {
    render(
      <>
        <Select showSearch aria-label="담당자" options={managers} defaultValue="E1" />
        <button type="button">다음</button>
      </>,
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, '없는사람');
    expect(screen.getByText('검색 결과가 없습니다.')).toBeInTheDocument();
    await userEvent.tab();
    expect(input).toHaveValue('김민준');
  });

  it('대화상자 안에서는 목록을 대화상자 안에 그린다', async () => {
    render(
      <div role="dialog" aria-label="등록">
        <Select showSearch aria-label="담당자" options={managers} />
      </div>,
    );
    await userEvent.click(screen.getByRole('combobox'));
    expect(screen.getByRole('dialog')).toContainElement(screen.getByRole('listbox'));
  });
});

