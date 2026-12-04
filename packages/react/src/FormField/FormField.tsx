import { useId, type CSSProperties, type ReactNode } from 'react';
import { Tooltip } from '../Tooltip/Tooltip';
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
  /** `horizontal`일 때 라벨 정렬. 라벨 끝을 입력 상자에 붙이는 화면은 `right`를 쓴다. @default 'left' */
  labelAlign?: 'left' | 'right';
  /** 라벨 뒤에 쌍점(:)을 붙인다. @default false */
  colon?: boolean;
  /**
   * 라벨 옆 도움말 아이콘의 말풍선 내용. 마우스를 올리거나 아이콘에 포커스하면 보인다.
   * 꼭 알아야 하는 내용은 말풍선 대신 `help`에 쓴다.
   */
  tooltip?: ReactNode;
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
  labelAlign = 'left',
  colon = false,
  tooltip,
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
        className={cx(
          styles.root,
          layout === 'horizontal' && styles.horizontal,
          layout === 'horizontal' && labelAlign === 'right' && styles.labelRight,
          disabled && styles.disabled,
          className,
        )}
        style={rootStyle}
      >
        <div className={styles.labelWrap}>
          <label id={`${id}-label`} className={cx(styles.label, colon && styles.colon)} htmlFor={id}>
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                *
              </span>
            )}
          </label>
          {tooltip != null && tooltip !== false && (
            <Tooltip title={tooltip}>
              <button type="button" className={styles.tooltipIcon} aria-label={typeof label === 'string' ? `${label} 도움말` : '도움말'}>
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M6.3 6.2a1.8 1.8 0 1 1 2.5 1.7c-.5.2-.8.6-.8 1.1v.4M8 11.3v.1" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </button>
            </Tooltip>
          )}
        </div>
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
