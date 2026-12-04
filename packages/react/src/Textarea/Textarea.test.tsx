import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('글자 수를 보여 준다', async () => {
    render(<Textarea aria-label="비고" showCount maxLength={200} />);
    await userEvent.type(screen.getByRole('textbox'), '납품 지연');
    expect(screen.getByText('5 / 200')).toBeInTheDocument();
  });

  it('제어 값의 글자 수를 센다', () => {
    render(<Textarea aria-label="비고" showCount value="abc" readOnly />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('status="error"면 aria-invalid가 붙는다', () => {
    render(<Textarea aria-label="사유" status="error" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(<Textarea aria-label="비고" showCount maxLength={100} defaultValue="메모" />);
    await expectNoA11yViolations(container);
  });

  it('최대 글자 수를 설명으로 연결한다', () => {
    render(<Textarea aria-label="비고" showCount maxLength={200} />);
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('최대 200자');
  });

  describe('autoSize', () => {
    // jsdom에는 레이아웃이 없으므로 줄 수 × 24px를 scrollHeight로 흉내 낸다(jsdom 줄 높이 = 글자 16px × 1.5).
    const desc = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollHeight');
    beforeEach(() => {
      Object.defineProperty(HTMLElement.prototype, 'scrollHeight', {
        configurable: true,
        get(this: HTMLElement) {
          return this instanceof HTMLTextAreaElement ? this.value.split('\n').length * 24 : 0;
        },
      });
    });
    afterEach(() => {
      if (desc) Object.defineProperty(HTMLElement.prototype, 'scrollHeight', desc);
    });

    it('내용에 맞춰 늘어나고 maxRows에서 멈춘다', async () => {
      render(<Textarea aria-label="비고" autoSize={{ minRows: 2, maxRows: 4 }} />);
      const box = screen.getByRole('textbox') as HTMLTextAreaElement;
      expect(box.style.height).toBe('48px');
      expect(box).toHaveAttribute('rows', '2');
      await userEvent.type(box, '1{Enter}2{Enter}3');
      expect(box.style.height).toBe('72px');
      expect(box.style.overflowY).toBe('hidden');
      await userEvent.type(box, '{Enter}4{Enter}5{Enter}6');
      expect(box.style.height).toBe('96px');
      expect(box.style.overflowY).toBe('auto');
    });
  });
});
