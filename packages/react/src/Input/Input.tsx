import { forwardRef, useImperativeHandle, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import styles from './Input.module.css';

export type InputSize = 'small' | 'middle' | 'large';
export type InputStatus = 'error' | 'warning';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  /** 크기. 기본 크기는 화면 밀도(`data-density`)를 따른다. @default 'middle' */
  size?: InputSize;
  /** 검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다. */
  status?: InputStatus;
  /** 입력 앞에 붙는 내용(아이콘·단위 등). 장식이면 `aria-hidden`을 준다. */
  prefix?: ReactNode;
  /** 입력 뒤에 붙는 내용(단위 등). 예: `원`, `%` */
  suffix?: ReactNode;
  /** 값이 있을 때 지우기 버튼을 보여 준다. 지우면 `onChange`가 빈 값으로 호출된다. */
  allowClear?: boolean;
}

/** React가 onChange를 받도록 값을 바꾸고 input 이벤트를 보낸다. */
function setNativeValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

/**
 * 한 줄 텍스트 입력.
 *
 * `className`·`style`은 바깥 상자에, 나머지 속성은 `<input>`에 들어간다.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    size = 'middle',
    status,
    prefix,
    suffix,
    allowClear = false,
    className,
    style,
    disabled,
    readOnly,
    value,
    defaultValue,
    onChange,
    type = 'text',
    ...rest
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const field = useFieldProps({ ...rest, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  // 지우기 버튼 표시를 위해 비제어 입력의 값 유무를 추적한다.
  const [hasValue, setHasValue] = useState(() => String(value ?? defaultValue ?? '') !== '');
  const showClear = allowClear && !isDisabled && !readOnly && (value !== undefined ? String(value) !== '' : hasValue);

  return (
    <span
      className={cx(
        styles.root,
        resolvedStatus && styles[resolvedStatus],
        size !== 'middle' && styles[size],
        readOnly && styles.readOnly,
        isDisabled && styles.disabled,
        className,
      )}
      style={style}
      onMouseDown={(e) => {
        // 상자 여백을 눌러도 입력에 포커스
        if (e.target === e.currentTarget) {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }}
    >
      {prefix != null && <span className={styles.affix}>{prefix}</span>}
      <input
        {...rest}
        ref={inputRef}
        type={type}
        className={styles.input}
        id={field.id}
        aria-describedby={field['aria-describedby']}
        aria-invalid={field['aria-invalid']}
        aria-required={field['aria-required']}
        disabled={isDisabled}
        readOnly={readOnly}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => {
          setHasValue(e.target.value !== '');
          onChange?.(e);
        }}
      />
      {showClear && (
        <button
          type="button"
          className={styles.clear}
          aria-label="입력 지우기"
          tabIndex={-1}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            const input = inputRef.current;
            if (!input) return;
            setNativeValue(input, '');
            input.focus();
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
            <path d="m1.5 1.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
      {suffix != null && <span className={styles.affix}>{suffix}</span>}
    </span>
  );
});
