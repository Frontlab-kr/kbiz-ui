import { forwardRef, useCallback, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type TextareaHTMLAttributes } from 'react';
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
  /** 크기 조절 손잡이. `autoSize`를 쓰면 꺼진다. @default true */
  resizable?: boolean;
  /**
   * 내용에 맞춰 높이를 늘린다. `true`면 제한 없이, `{ minRows, maxRows }`로 줄 수를 제한한다.
   * 최대 줄 수를 넘으면 스크롤된다.
   */
  autoSize?: boolean | { minRows?: number; maxRows?: number };
}

/** 내용 높이에 맞춰 textarea 높이를 정한다. */
function fitHeight(el: HTMLTextAreaElement, minRows: number, maxRows?: number) {
  const cs = getComputedStyle(el);
  const lineHeight = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5 || 20;
  const padding = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
  el.style.height = 'auto';
  const min = lineHeight * minRows + padding;
  const max = maxRows !== undefined ? lineHeight * maxRows + padding : Infinity;
  const height = Math.min(Math.max(el.scrollHeight, min), max);
  el.style.height = `${height}px`;
  el.style.overflowY = el.scrollHeight > max ? 'auto' : 'hidden';
}

/**
 * 여러 줄 텍스트 입력. 비고·사유처럼 긴 글을 받을 때 쓴다.
 *
 * `className`·`style`은 바깥 상자에, 나머지 속성은 `<textarea>`에 들어간다.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { status, showCount = false, resizable = true, autoSize, className, style, disabled, readOnly, value, defaultValue, onChange, rows = 3, maxLength, ...rest },
  ref,
) {
  const innerRef = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => innerRef.current!);
  const countId = `kb-textarea-count-${useId()}`;
  const hasLimitHint = showCount && maxLength !== undefined;
  const field = useFieldProps({
    ...rest,
    'aria-describedby': [rest['aria-describedby'], hasLimitHint ? countId : undefined].filter(Boolean).join(' ') || undefined,
    disabled,
    invalid: status === 'error',
  });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  const [innerLength, setInnerLength] = useState(() => String(defaultValue ?? '').length);
  const length = value !== undefined ? String(value).length : innerLength;

  const minRows = typeof autoSize === 'object' ? (autoSize.minRows ?? 1) : rows;
  const maxRows = typeof autoSize === 'object' ? autoSize.maxRows : undefined;
  const resize = useCallback(() => {
    if (autoSize && innerRef.current) fitHeight(innerRef.current, minRows, maxRows);
  }, [autoSize, minRows, maxRows]);
  useLayoutEffect(resize, [resize, value]);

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
        ref={innerRef}
        rows={autoSize ? minRows : rows}
        maxLength={maxLength}
        className={cx(inputStyles.input, styles.textarea, (!resizable || autoSize) && styles.noResize, autoSize && styles.autoSize)}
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
          resize();
        }}
      />
      {showCount && (
        <span className={cx(styles.count, maxLength !== undefined && length > maxLength && styles.over)} aria-hidden="true">
          {maxLength !== undefined ? `${length.toLocaleString()} / ${maxLength.toLocaleString()}` : length.toLocaleString()}
        </span>
      )}
      {hasLimitHint && (
        <span id={countId} className={inputStyles.srOnly}>
          최대 {maxLength.toLocaleString()}자
        </span>
      )}
    </span>
  );
});
