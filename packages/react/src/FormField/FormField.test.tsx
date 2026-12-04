import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { Input } from '../Input';
import { Textarea } from '../Textarea';
import { FormField, useFormField } from '.';

describe('FormField', () => {
  it('라벨과 입력 요소를 연결한다', () => {
    render(
      <FormField label="거래처명">
        <Input />
      </FormField>,
    );
    expect(screen.getByLabelText('거래처명')).toBeInstanceOf(HTMLInputElement);
  });

  it('필수 표시는 aria-required로 전달하고 * 는 읽지 않는다', () => {
    render(
      <FormField label="거래처명" required>
        <Input />
      </FormField>,
    );
    const input = screen.getByRole('textbox', { name: '거래처명' });
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(input).toBeRequired();
  });

  it('오류·도움말을 aria-describedby로 연결하고 오류 상태가 된다', () => {
    render(
      <FormField label="이메일" error="형식이 올바르지 않습니다." help="회사 메일을 입력하세요.">
        <Input />
      </FormField>,
    );
    const input = screen.getByRole('textbox', { name: '이메일' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('형식이 올바르지 않습니다. 회사 메일을 입력하세요.');
  });

  it('disabled를 안의 입력 요소에 전달한다', () => {
    render(
      <FormField label="비고" disabled>
        <Textarea />
      </FormField>,
    );
    expect(screen.getByRole('textbox', { name: '비고' })).toBeDisabled();
  });

  it('htmlFor로 id를 정할 수 있다', () => {
    render(
      <FormField label="코드" htmlFor="code">
        <Input />
      </FormField>,
    );
    expect(screen.getByLabelText('코드')).toHaveAttribute('id', 'code');
  });

  it('useFormField로 직접 만든 입력도 연결할 수 있다', () => {
    function Custom() {
      const field = useFormField();
      return <input id={field?.id} aria-describedby={field?.describedBy} />;
    }
    render(
      <FormField label="직접 만든 입력" help="도움말">
        <Custom />
      </FormField>,
    );
    expect(screen.getByLabelText('직접 만든 입력')).toHaveAccessibleDescription('도움말');
  });

  it('접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <FormField label="거래처명" required error="필수 입력입니다.">
          <Input />
        </FormField>
        <FormField label="비고" layout="horizontal" help="200자 이내">
          <Textarea />
        </FormField>
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
