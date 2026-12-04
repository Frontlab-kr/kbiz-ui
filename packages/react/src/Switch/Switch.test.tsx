import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { Switch } from './Switch';

// jsdom에는 ResizeObserver가 없다(Radix가 폼 안에서 크기를 잰다).
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver;

describe('Switch', () => {
  it('누르면 켜지고 onChange가 켜짐 여부를 받는다', async () => {
    const onChange = vi.fn();
    render(<Switch onChange={onChange}>알림 받기</Switch>);
    const sw = screen.getByRole('switch', { name: '알림 받기' });
    await userEvent.click(sw);
    expect(sw).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it('Space·Enter로 바꾼다', async () => {
    render(<Switch defaultChecked aria-label="사용" />);
    const sw = screen.getByRole('switch');
    sw.focus();
    await userEvent.keyboard(' ');
    expect(sw).not.toBeChecked();
    await userEvent.keyboard('{Enter}');
    expect(sw).toBeChecked();
  });

  it('제어 값을 따른다', async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} aria-label="사용" />);
    await userEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('switch')).not.toBeChecked();
  });

  it('FormField 라벨이 연결되고 disabled가 전달된다', () => {
    render(
      <FormField label="사용 여부" disabled help="관리자만 바꿀 수 있습니다.">
        <Switch />
      </FormField>,
    );
    const sw = screen.getByRole('switch', { name: '사용 여부' });
    expect(sw).toBeDisabled();
    expect(sw).toHaveAccessibleDescription('관리자만 바꿀 수 있습니다.');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <Switch>알림</Switch>
        <Switch defaultChecked size="small" aria-label="작게" />
        <Switch disabled defaultChecked>
          비활성
        </Switch>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
