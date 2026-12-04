import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { Input, type InputProps } from '../Input/Input';
import { cx } from '../utils/cx';
import { caretAfterFormat, clamp, formatTyping, formatValue, parseNumber, roundTo, type NumberFormatOptions } from './format';
import styles from './NumberInput.module.css';

export interface NumberInputProps
  extends Omit<InputProps, 'value' | 'defaultValue' | 'onChange' | 'type' | 'min' | 'max' | 'step' | 'allowClear'> {
  /** 값(제어). 비어 있으면 `null`. */
  value?: number | null;
  /** 처음 값(비제어). */
  defaultValue?: number | null;
  /** 값이 바뀔 때. 입력 중에도 호출되며, 범위 제한·반올림은 포커스를 잃을 때 적용된다. */
  onChange?: (value: number | null) => void;
  /** 최솟값. 0 이상이면 음수 기호를 받지 않는다. */
  min?: number;
  /** 최댓값 */
  max?: number;
  /** 위·아래 화살표 키로 바꾸는 양. @default 1 */
  step?: number;
  /** 소수점 아래 자릿수. 금액은 0. @default 0 */
  precision?: number;
  /** 천 단위 콤마. @default true */
  useGrouping?: boolean;
  /** 글자 정렬. 금액·수량은 오른쪽 정렬이 관례다. @default 'right' */
  align?: 'left' | 'right';
  /**
   * 오른쪽에 늘리기·줄이기 버튼을 둔다. 키보드는 ↑↓로 같은 일을 하므로 버튼은 Tab 순서에서 빠진다.
   * @default false
   */
  controls?: boolean;
}

/**
 * 숫자·금액 입력. 입력하는 동안 천 단위 콤마를 넣고 커서 위치를 지킨다.
 *
 * 화면에는 `1,234,000`, 값은 `1234000`(number)이다. `name`을 주면 폼 제출 시 콤마 없는 값이 전송된다.
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  {
    value,
    defaultValue,
    onChange,
    min,
    max,
    step = 1,
    precision = 0,
    useGrouping = true,
    align = 'right',
    controls = false,
    name,
    suffix,
    disabled,
    className,
    onBlur,
    onKeyDown,
    readOnly,
    ...rest
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const opts: NumberFormatOptions = { precision, allowNegative: min === undefined || min < 0, useGrouping };
  const [text, setText] = useState(() => formatValue(value !== undefined ? value : (defaultValue ?? null), opts));
  const pendingCaret = useRef<number | null>(null);
  const current = parseNumber(text);

  // 바깥에서 value가 바뀌면 표시를 맞춘다(입력 중 같은 값이면 그대로 둔다).
  useEffect(() => {
    if (value === undefined) return;
    if (value !== parseNumber(text)) setText(formatValue(value, opts));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useLayoutEffect(() => {
    if (pendingCaret.current === null || !inputRef.current) return;
    if (document.activeElement === inputRef.current) {
      inputRef.current.setSelectionRange(pendingCaret.current, pendingCaret.current);
    }
    pendingCaret.current = null;
  }, [text]);

  const commit = (next: number | null) => {
    setText(formatValue(next, opts));
    if (next !== current) onChange?.(next);
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    if (current !== null) {
      const fixed = clamp(roundTo(current, precision), min, max);
      setText(formatValue(fixed, opts));
      if (fixed !== current) onChange?.(fixed);
    } else if (text !== '') {
      setText('');
    }
    onBlur?.(e);
  };

  const stepBy = (delta: number) => commit(clamp(roundTo((current ?? 0) + delta, precision), min, max));

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!readOnly && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      stepBy((e.key === 'ArrowUp' ? step : -step) * (e.shiftKey ? 10 : 1));
    }
    onKeyDown?.(e);
  };

  const inactive = readOnly || disabled;
  const spin = controls ? (
    <span className={styles.controls}>
      <button
        type="button"
        tabIndex={-1}
        className={styles.spin}
        aria-label="늘리기"
        disabled={inactive || (max !== undefined && current !== null && current >= max)}
        onMouseDown={(e) => {
          e.preventDefault();
          inputRef.current?.focus();
        }}
        onClick={() => stepBy(step)}
      >
        <svg width="8" height="5" viewBox="0 0 8 5" aria-hidden="true" focusable="false">
          <path d="M1 4 4 1l3 3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        tabIndex={-1}
        className={styles.spin}
        aria-label="줄이기"
        disabled={inactive || (min !== undefined && current !== null && current <= min)}
        onMouseDown={(e) => {
          e.preventDefault();
          inputRef.current?.focus();
        }}
        onClick={() => stepBy(-step)}
      >
        <svg width="8" height="5" viewBox="0 0 8 5" aria-hidden="true" focusable="false">
          <path d="m1 1 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </span>
  ) : null;

  return (
    <>
      <Input
        {...rest}
        ref={inputRef}
        className={cx(styles.root, align === 'left' && styles.left, controls && styles.withControls, className)}
        disabled={disabled}
        suffix={
          suffix != null || spin ? (
            <>
              {suffix}
              {spin}
            </>
          ) : undefined
        }
        type="text"
        inputMode={precision > 0 ? 'decimal' : 'numeric'}
        autoComplete="off"
        role="spinbutton"
        aria-valuenow={current ?? undefined}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={text || undefined}
        readOnly={readOnly}
        value={text}
        onChange={(e) => {
          const raw = e.target.value;
          const caret = e.target.selectionStart ?? raw.length;
          const next = formatTyping(raw, opts);
          pendingCaret.current = caretAfterFormat(raw.slice(0, caret), next);
          setText(next);
          const parsed = parseNumber(next);
          if (parsed !== current) onChange?.(parsed);
        }}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
      {name && <input type="hidden" name={name} value={current ?? ''} />}
    </>
  );
});
