import { forwardRef, useState, type TextareaHTMLAttributes } from 'react';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import styles from './Textarea.module.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다. */
  status?: InputStatus;
  /** 글자 수 표시. `maxLength`가 있으면 `12 / 200` 형식. */
  showCount?: boolean;
  /** 크기 조절 손잡이. @default true */
  resizable?: boolean;
}

/**
 * 여러 줄 텍스트 입력. 비고·사유처럼 긴 글을 받을 때 쓴다.
 *
 * `className`·`style`은 바깥 상자에, 나머지 속성은 `<textarea>`에 들어간다.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { status, showCount = false, resizable = true, className, style, disabled, readOnly, value, defaultValue, onChange, rows = 3, maxLength, ...rest },
  ref,
) {
  const field = useFieldProps({ ...rest, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  const [innerLength, setInnerLength] = useState(() => String(defaultValue ?? '').length);
  const length = value !== undefined ? String(value).length : innerLength;

  return (
    <span
      className={cx(
        inputStyles.root,
        styles.root,
        resolvedStatus && inputStyles[resolvedStatus],
        readOnly && inputStyles.readOnly,
        isDisabled && inputStyles.disabled,
        className,
      )}
      style={style}
    >
      <textarea
        {...rest}
        ref={ref}
        rows={rows}
        maxLength={maxLength}
        className={cx(inputStyles.input, styles.textarea, !resizable && styles.noResize)}
        id={field.id}
        aria-describedby={field['aria-describedby']}
        aria-invalid={field['aria-invalid']}
        aria-required={field['aria-required']}
        disabled={isDisabled}
        readOnly={readOnly}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => {
          setInnerLength(e.target.value.length);
          onChange?.(e);
        }}
      />
      {showCount && (
        <span className={cx(styles.count, maxLength !== undefined && length > maxLength && styles.over)} aria-hidden="true">
          {maxLength !== undefined ? `${length.toLocaleString()} / ${maxLength.toLocaleString()}` : length.toLocaleString()}
        </span>
      )}
    </span>
  );
});
