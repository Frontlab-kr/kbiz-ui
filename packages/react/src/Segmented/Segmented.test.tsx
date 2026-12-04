import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { Segmented } from './Segmented';

const units = ['일', '주', '월'];

describe('Segmented', () => {
  it('처음에는 첫 선택지가 선택되고, 누르면 값을 넘긴다', async () => {
    const onChange = vi.fn();
    render(<Segmented aria-label="조회 단위" options={units} onChange={onChange} />);
    expect(screen.getByRole('radio', { name: '일' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(screen.getByRole('radio', { name: '월' }));
    expect(onChange).toHaveBeenCalledWith('월');
    expect(screen.getByRole('radio', { name: '월' })).toHaveAttribute('aria-checked', 'true');
  });

  it('네 방향키·Home·End로 바로 고르고, 비활성은 건너뛴다', async () => {
    const onChange = vi.fn();
    render(
      <Segmented
        aria-label="조회 단위"
        options={['일', { label: '주', value: '주', disabled: true }, '월', '년']}
        defaultValue="일"
        onChange={onChange}
      />,
    );
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: '일' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: '월' })).toHaveFocus();
    expect(onChange).toHaveBeenLastCalledWith('월');
    await userEvent.keyboard('{ArrowDown}');
    expect(onChange).toHaveBeenLastCalledWith('년');
    await userEvent.keyboard('{ArrowDown}'); // 끝에서 처음으로
    expect(onChange).toHaveBeenLastCalledWith('일');
    await userEvent.keyboard('{ArrowUp}');
    expect(onChange).toHaveBeenLastCalledWith('년');
    await userEvent.keyboard('{ArrowLeft}');
    expect(onChange).toHaveBeenLastCalledWith('월');
    await userEvent.keyboard('{Home}');
    expect(onChange).toHaveBeenLastCalledWith('일');
    await userEvent.keyboard('{End}');
    expect(onChange).toHaveBeenLastCalledWith('년');
  });

  it('Tab은 묶음을 한 번에 지나간다', async () => {
    render(
      <>
        <Segmented aria-label="보기" options={units} defaultValue="주" />
        <button type="button">다음</button>
      </>,
    );
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: '주' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: '다음' })).toHaveFocus();
  });

  it('제어 값을 따르고 name으로 전송된다', async () => {
    function Controlled() {
      const [v, setV] = useState('주');
      return (
        <form aria-label="폼">
          <Segmented aria-label="단위" name="unit" options={units} value={v} onChange={setV} />
          <output>{v}</output>
        </form>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole('radio', { name: '월' }));
    expect(screen.getByRole('status')).toHaveTextContent('월');
    expect(new FormData(screen.getByRole('form')).get('unit')).toBe('월');
  });

  it('비활성 묶음은 고를 수 없다', async () => {
    const onChange = vi.fn();
    render(<Segmented aria-label="단위" options={units} disabled onChange={onChange} />);
    await userEvent.click(screen.getByRole('radio', { name: '주' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('FormField 라벨이 묶음 이름이 되고 접근성 위반이 없다', async () => {
    const { container } = render(
      <FormField label="조회 단위">
        <Segmented options={[...units, { label: '', value: 'list', icon: <svg aria-hidden="true" />, 'aria-label': '목록 보기' }]} />
      </FormField>,
    );
    expect(screen.getByRole('radiogroup', { name: '조회 단위' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '목록 보기' })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
