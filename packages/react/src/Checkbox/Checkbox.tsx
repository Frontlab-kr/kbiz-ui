import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { Checkbox as RadixCheckbox } from 'radix-ui';
import { useFieldProps } from '../FormField/context';
import { cx } from '../utils/cx';
import styles from './Checkbox.module.css';

export interface CheckboxProps {
  /** 선택 여부(제어). */
  checked?: boolean;
  /** 처음 선택 여부(비제어). */
  defaultChecked?: boolean;
  /** 일부 선택 상태(–). 전체 선택 체크박스에 쓴다. 이 값이 `true`면 `checked`보다 우선해서 보인다. */
  indeterminate?: boolean;
  /** 선택이 바뀔 때. 이벤트가 아니라 선택 여부를 받는다. */
  onChange?: (checked: boolean) => void;
  /** 비활성 */
  disabled?: boolean;
  /** 폼 제출 시 이름. 선택하면 `value`가 전송된다. */
  name?: string;
  /** 폼 제출 값. @default 'on' */
  value?: string;
  /** 필수 */
  required?: boolean;
  /** 라벨. 없으면 `aria-label`로 이름을 줘야 한다. */
  children?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

/**
 * 체크박스. 여러 개 중 원하는 만큼 고를 때 쓴다.
 *
 * `className`·`style`은 라벨을 포함한 바깥 요소에, `ref`는 체크 상자(`role="checkbox"`)에 붙는다.
 */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  {
    checked,
    defaultChecked,
    indeterminate = false,
    onChange,
    disabled,
    name,
    value,
    required,
    children,
    className,
    style,
    ...rest
  },
  ref,
) {
  const field = useFieldProps({ ...rest, disabled });
  const isDisabled = field.disabled ?? false;
  const state: RadixCheckbox.CheckedState | undefined = indeterminate ? 'indeterminate' : checked;

  return (
    <label className={cx(styles.root, isDisabled && styles.disabled, className)} style={style}>
      <RadixCheckbox.Root
        ref={ref}
        className={styles.box}
        id={field.id}
        checked={state}
        defaultChecked={defaultChecked}
        onCheckedChange={(next) => onChange?.(next === true)}
        disabled={isDisabled}
        name={name}
        value={value}
        required={required}
        aria-label={rest['aria-label']}
        aria-labelledby={rest['aria-labelledby']}
        aria-describedby={field['aria-describedby']}
        aria-invalid={field['aria-invalid']}
        aria-required={field['aria-required'] || required || undefined}
      >
        <RadixCheckbox.Indicator className={styles.indicator}>
          {indeterminate ? (
            <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <path d="M3 6h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <path d="m2.5 6.2 2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      {children != null && <span className={styles.label}>{children}</span>}
    </label>
  );
});
