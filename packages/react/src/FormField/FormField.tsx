import { useId, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { FormFieldContext } from './context';
import styles from './FormField.module.css';

export interface FormFieldProps {
  /** 라벨. 입력 요소와 자동으로 연결된다. */
  label: ReactNode;
  /** 필수 입력. 라벨 옆에 * 를 표시하고 입력 요소에 `aria-required`를 붙인다. */
  required?: boolean;
  /** 오류 메시지. 있으면 입력 요소가 오류 상태(`aria-invalid`)가 되고 메시지가 연결된다. */
  error?: ReactNode;
  /** 도움말. 입력 요소의 `aria-describedby`로 연결된다. */
  help?: ReactNode;
  /** 비활성. 안의 입력 요소도 비활성이 된다. */
  disabled?: boolean;
  /**
   * 배치. 조회조건·상세 폼처럼 라벨이 왼쪽에 오는 SI 화면은 `horizontal`을 쓴다.
   * @default 'vertical'
   */
  layout?: 'vertical' | 'horizontal';
  /** `horizontal`일 때 라벨 너비. @default 96 */
  labelWidth?: number | string;
  /** 입력 요소 id를 직접 정한다. 없으면 자동으로 만든다. */
  htmlFor?: string;
  className?: string;
  style?: CSSProperties;
  /** 입력 요소 하나 */
  children: ReactNode;
}

/**
 * 라벨·필수 표시·도움말·오류 메시지를 입력 요소와 연결한다.
 *
 * Input, NumberInput, Textarea는 FormField 안에 넣기만 하면 연결된다.
 */
export function FormField({
  label,
  required = false,
  error,
  help,
  disabled = false,
  layout = 'vertical',
  labelWidth,
  htmlFor,
  className,
  style,
  children,
}: FormFieldProps) {
  const autoId = useId();
  const id = htmlFor ?? `kb-field-${autoId}`;
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const invalid = error !== undefined && error !== null && error !== false && error !== '';

  const rootStyle =
    labelWidth !== undefined
      ? ({ ...style, '--kb-field-label-width': typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth } as CSSProperties)
      : style;

  return (
    <FormFieldContext.Provider
      value={{ id, describedBy: [errorId, helpId].filter(Boolean).join(' ') || undefined, invalid, required, disabled }}
    >
      <div
        className={cx(styles.root, layout === 'horizontal' && styles.horizontal, disabled && styles.disabled, className)}
        style={rootStyle}
      >
        <label id={`${id}-label`} className={styles.label} htmlFor={id}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
        <div className={styles.control}>
          {children}
          {invalid && (
            <p id={errorId} className={styles.error}>
              {error}
            </p>
          )}
          {help && (
            <p id={helpId} className={styles.help}>
              {help}
            </p>
          )}
        </div>
      </div>
    </FormFieldContext.Provider>
  );
}
