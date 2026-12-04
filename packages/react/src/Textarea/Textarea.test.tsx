import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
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
});
