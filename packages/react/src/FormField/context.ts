import { createContext, useContext } from 'react';

export interface FormFieldContextValue {
  /** 입력 요소에 붙일 id (label의 htmlFor와 같다) */
  id: string;
  /** 도움말·오류 메시지 id. 입력 요소의 aria-describedby로 쓴다. */
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}

export const FormFieldContext = createContext<FormFieldContextValue | null>(null);

/**
 * FormField 안에서 라벨·오류 연결 정보를 가져온다.
 * 이 시스템에 없는 입력 요소(직접 만든 컴포넌트 등)를 FormField와 연결할 때 쓴다.
 */
export function useFormField(): FormFieldContextValue | null {
  return useContext(FormFieldContext);
}

/** 입력 요소가 받은 props와 FormField 정보를 합친 접근성 속성 */
export function useFieldProps(props: {
  id?: string | undefined;
  'aria-describedby'?: string | undefined;
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling' | undefined;
  'aria-required'?: boolean | 'true' | 'false' | undefined;
  disabled?: boolean | undefined;
  invalid?: boolean | undefined;
}) {
  const field = useFormField();
  const describedBy = [field?.describedBy, props['aria-describedby']].filter(Boolean).join(' ') || undefined;
  const invalid = props.invalid || field?.invalid || props['aria-invalid'] === true || props['aria-invalid'] === 'true';
  const required = field?.required || props['aria-required'] === true || props['aria-required'] === 'true';
  return {
    id: props.id ?? field?.id,
    'aria-describedby': describedBy,
    'aria-invalid': invalid || undefined,
    'aria-required': required || undefined,
    disabled: props.disabled ?? field?.disabled,
    invalid,
  };
}
