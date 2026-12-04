import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { Popover } from 'radix-ui';
import { CalendarIcon } from '../DatePicker/Calendar';
import { caretAfterDateFormat } from '../DatePicker/date';
import calendarStyles from '../DatePicker/DatePicker.module.css';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputSize, InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import { clampMonth, currentMonth, formatMonth, formatMonthTyping, parseMonthInput, type MonthFormat } from './month';
import { MonthGrid } from './MonthGrid';
import styles from './MonthPicker.module.css';

export interface MonthPickerProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'type' | 'min' | 'max' | 'prefix'> {
  /** 값(제어). `'YYYY-MM'` 문자열, 비어 있으면 `null`. */
  value?: string | null;
  /** 처음 값(비제어). `'YYYY-MM'` */
  defaultValue?: string | null;
  /** 월이 확정될 때(표에서 고르거나, 입력 후 포커스를 잃거나 Enter). 값은 `'YYYY-MM'` 또는 `null`. */
  onChange?: (value: string | null) => void;
  /** 화면 표시 형식. 값 형식(`YYYY-MM`)과는 별개다. @default 'YYYY.MM' */
  format?: MonthFormat;
  /** 고를 수 있는 가장 이른 월 `'YYYY-MM'` */
  min?: string;
  /** 고를 수 있는 가장 늦은 월 `'YYYY-MM'` */
  max?: string;
  /** 고를 수 없는 월. `true`를 돌려주면 막는다(예: 마감된 월). */
  disabledMonth?: (month: string) => boolean;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: InputSize;
  /** 검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다. */
  status?: InputStatus;
}

function isAllowedMonth(m: string, min?: string, max?: string, disabledMonth?: (month: string) => boolean) {
  if (min !== undefined && m < min) return false;
  if (max !== undefined && m > max) return false;
  return !(disabledMonth?.(m) ?? false);
}

/**
 * 연월 입력(정산월·기준월 등). `202612`처럼 숫자만 쳐도 되고, 월 표에서 골라도 된다.
 *
 * 잘못된 월이나 범위를 벗어난 월을 입력하고 나가면 마지막 올바른 값으로 되돌린다.
 * `className`·`style`은 바깥 상자에, 나머지 속성과 `ref`는 `<input>`에 들어간다.
 */
export const MonthPicker = forwardRef<HTMLInputElement, MonthPickerProps>(function MonthPicker(
  {
    value,
    defaultValue,
    onChange,
    format = 'YYYY.MM',
    min,
    max,
    disabledMonth,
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
  const [text, setText] = useState(() => formatMonth(current, format));
  const [open, setOpen] = useState(false);
  const interactedOutside = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const field = useFieldProps({ ...rest, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  useEffect(() => {
    if (isControlled) setText(formatMonth(value, format));
  }, [isControlled, value, format]);

  // 구분자를 넣은 뒤 커서 위치를 지킨다.
  useLayoutEffect(() => {
    const input = inputRef.current;
    if (pendingCaret.current === null || !input) return;
    if (document.activeElement === input) input.setSelectionRange(pendingCaret.current, pendingCaret.current);
    pendingCaret.current = null;
  }, [text]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const caret = e.target.selectionStart ?? raw.length;
    const next = formatMonthTyping(raw, format);
    pendingCaret.current = caretAfterDateFormat(raw.slice(0, caret), next);
    setText(next);
  };

  const commit = (next: string | null) => {
    setText(formatMonth(next, format));
    if (!isControlled) setInner(next);
    if (next !== current) onChange?.(next);
  };

  /** 입력한 글자를 확정한다. 잘못되면 되돌린다. */
  const commitText = () => {
    if (text.trim() === '') return commit(null);
    const parsed = parseMonthInput(text);
    if (parsed && isAllowedMonth(parsed, min, max, disabledMonth)) commit(parsed);
    else setText(formatMonth(current, format));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitText();
    if (e.key === 'ArrowDown' && e.altKey && !readOnly && !isDisabled) {
      e.preventDefault();
      setOpen(true);
    }
    onKeyDown?.(e);
  };

  const initialFocus = clampMonth(current ?? currentMonth(), min, max);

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
            ref={inputRef}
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
            onChange={handleChange}
            onBlur={(e) => {
              commitText();
              onBlur?.(e);
            }}
            onKeyDown={handleKeyDown}
          />
          <Popover.Trigger asChild>
            <button type="button" className={calendarStyles.trigger} aria-label="월 선택 열기" disabled={isDisabled || readOnly}>
              <CalendarIcon />
            </button>
          </Popover.Trigger>
          {name && <input type="hidden" name={name} value={current ?? ''} />}
        </span>
      </Popover.Anchor>
      <Popover.Portal>
        <Popover.Content
          className={calendarStyles.popup}
          align="start"
          sideOffset={4}
          aria-label="월 선택"
          onOpenAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={() => {
            interactedOutside.current = true;
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (!interactedOutside.current) inputRef.current?.focus();
          }}
        >
          <MonthGrid
            selected={current}
            initialFocus={initialFocus}
            min={min}
            max={max}
            disabledMonth={disabledMonth}
            onSelect={(m) => {
              commit(m);
              setOpen(false);
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
});
