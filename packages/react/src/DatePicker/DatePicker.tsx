import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type InputHTMLAttributes, type KeyboardEvent } from 'react';
import { Popover } from 'radix-ui';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputSize, InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import { Calendar, CalendarIcon } from './Calendar';
import { clampDate, formatDate, parseDateInput, todayISO, type DateFormat } from './date';
import styles from './DatePicker.module.css';
import { isAllowed, useDateTyping } from './useDateText';

export interface DatePickerProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'type' | 'min' | 'max' | 'prefix'> {
  /** 값(제어). `'YYYY-MM-DD'` 문자열, 비어 있으면 `null`. */
  value?: string | null;
  /** 처음 값(비제어). `'YYYY-MM-DD'` */
  defaultValue?: string | null;
  /** 날짜가 확정될 때(달력에서 고르거나, 입력 후 포커스를 잃거나 Enter). 값은 `'YYYY-MM-DD'` 또는 `null`. */
  onChange?: (value: string | null) => void;
  /** 화면 표시 형식. 값 형식(`YYYY-MM-DD`)과는 별개다. @default 'YYYY.MM.DD' */
  format?: DateFormat;
  /** 고를 수 있는 가장 이른 날짜 `'YYYY-MM-DD'` */
  min?: string;
  /** 고를 수 있는 가장 늦은 날짜 `'YYYY-MM-DD'` */
  max?: string;
  /** 고를 수 없는 날짜. `true`를 돌려주면 막는다(예: 주말). */
  disabledDate?: (date: string) => boolean;
  /** 공휴일. `{ '2026-12-25': '성탄절' }`처럼 날짜와 이름을 넘기면 달력에 일요일 색으로 표시하고 이름을 읽어 준다. 고를 수는 있다. */
  holidays?: Record<string, string>;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: InputSize;
  /** 검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다. */
  status?: InputStatus;
}

/**
 * 날짜 입력. 직접 입력(`20261204`처럼 숫자만 쳐도 된다)과 달력 선택을 함께 지원한다.
 *
 * 잘못된 날짜나 범위를 벗어난 날짜를 입력하고 나가면 마지막 올바른 값으로 되돌린다.
 * `className`·`style`은 바깥 상자에, 나머지 속성과 `ref`는 `<input>`에 들어간다.
 */
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(
  {
    value,
    defaultValue,
    onChange,
    format = 'YYYY.MM.DD',
    min,
    max,
    disabledDate,
    holidays,
    size = 'middle',
    status,
    className,
    style,
    disabled,
    readOnly,
    name,
    placeholder,
    onBlur,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const isControlled = value !== undefined;
  const [inner, setInner] = useState<string | null>(defaultValue ?? null);
  const current = isControlled ? value : inner;
  const [text, setText] = useState(() => formatDate(current, format));
  const [open, setOpen] = useState(false);
  const interactedOutside = useRef(false);

  const typing = useDateTyping(format, setText, text);
  useImperativeHandle(ref, () => typing.ref.current!);

  const field = useFieldProps({ ...rest, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  // 바깥 값이 바뀌면 표시를 맞춘다.
  useEffect(() => {
    if (isControlled) setText(formatDate(value, format));
  }, [isControlled, value, format]);

  const commit = (next: string | null) => {
    setText(formatDate(next, format));
    if (!isControlled) setInner(next);
    if (next !== current) onChange?.(next);
  };

  /** 입력한 글자를 확정한다. 잘못되면 되돌린다. */
  const commitText = () => {
    if (text.trim() === '') return commit(null);
    const parsed = parseDateInput(text);
    if (parsed && isAllowed(parsed, min, max, disabledDate)) commit(parsed);
    else setText(formatDate(current, format));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitText();
    if (e.key === 'ArrowDown' && e.altKey && !readOnly && !isDisabled) {
      e.preventDefault();
      setOpen(true);
    }
    onKeyDown?.(e);
  };

  const initialFocus = clampDate(current ?? todayISO(), min, max);

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        if (next) interactedOutside.current = false;
        setOpen(next);
      }}
    >
      <Popover.Anchor asChild>
        <span
          className={cx(
            inputStyles.root,
            resolvedStatus && inputStyles[resolvedStatus],
            size !== 'middle' && inputStyles[size],
            readOnly && inputStyles.readOnly,
            isDisabled && inputStyles.disabled,
            className,
          )}
          style={style}
        >
          <input
            {...rest}
            ref={typing.ref}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            className={cx(inputStyles.input, styles.input)}
            id={field.id}
            aria-describedby={field['aria-describedby']}
            aria-invalid={field['aria-invalid']}
            aria-required={field['aria-required']}
            disabled={isDisabled}
            readOnly={readOnly}
            placeholder={placeholder ?? format}
            value={text}
            onChange={typing.onChange}
            onBlur={(e) => {
              commitText();
              onBlur?.(e);
            }}
            onKeyDown={handleKeyDown}
          />
          <Popover.Trigger asChild>
            <button type="button" className={styles.trigger} aria-label="달력 열기" disabled={isDisabled || readOnly}>
              <CalendarIcon />
            </button>
          </Popover.Trigger>
          {name && <input type="hidden" name={name} value={current ?? ''} />}
        </span>
      </Popover.Anchor>
      <Popover.Portal>
        <Popover.Content
          className={styles.popup}
          align="start"
          sideOffset={4}
          aria-label="날짜 선택"
          onOpenAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={() => {
            interactedOutside.current = true;
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (!interactedOutside.current) typing.ref.current?.focus();
          }}
        >
          <Calendar
            selected={current}
            initialFocus={initialFocus}
            min={min}
            max={max}
            disabledDate={disabledDate}
            holidays={holidays}
            onSelect={(d) => {
              commit(d);
              setOpen(false);
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
});
