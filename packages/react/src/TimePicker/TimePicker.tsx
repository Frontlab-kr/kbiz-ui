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
import { caretAfterDateFormat } from '../DatePicker/date';
import calendarStyles from '../DatePicker/DatePicker.module.css';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputSize, InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import { formatTime, formatTimeTyping, nowTime, parseTime, parseTimeInput, segmentAt, stepTime, toTimeValue, type TimeFormat, type TimeParts } from './time';
import { TimePanel } from './TimePanel';
import styles from './TimePicker.module.css';

export interface TimePickerProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'type' | 'min' | 'max' | 'prefix' | 'step'> {
  /** 값(제어). 24시간 `'HH:mm'`(또는 `'HH:mm:ss'`) 문자열, 비어 있으면 `null`. */
  value?: string | null;
  /** 처음 값(비제어) */
  defaultValue?: string | null;
  /** 시각이 확정될 때(목록에서 확인, 입력 후 포커스를 잃거나 Enter, ↑↓로 바꿀 때). */
  onChange?: (value: string | null) => void;
  /** 값·표시 형식. 초까지 받으려면 `'HH:mm:ss'`. @default 'HH:mm' */
  format?: TimeFormat;
  /** 화면에 `오후 02:30`처럼 오전·오후로 표시한다. 값은 24시간 그대로다. */
  use12Hours?: boolean;
  /** 목록의 시 간격 @default 1 */
  hourStep?: number;
  /** 목록과 ↑↓의 분 간격(예: 10분 단위 예약) @default 1 */
  minuteStep?: number;
  /** 목록과 ↑↓의 초 간격 @default 1 */
  secondStep?: number;
  /** 고를 수 없는 시각. `true`를 돌려주면 막는다(예: 업무 시간 외). */
  disabledTime?: (value: TimeParts) => boolean;
  /** 크기. 기본 크기는 화면 밀도를 따른다. @default 'middle' */
  size?: InputSize;
  /** 검증 상태. FormField에 `error`가 있으면 자동으로 `error`가 된다. */
  status?: InputStatus;
}

/**
 * 시각 입력. `0930`처럼 숫자만 쳐도 되고, ↑↓로 커서가 있는 부분(시·분·초)을 바꾸거나, 목록에서 고를 수 있다.
 *
 * 잘못된 시각을 입력하고 나가면 마지막 올바른 값으로 되돌린다.
 * `className`·`style`은 바깥 상자에, 나머지 속성과 `ref`는 `<input>`에 들어간다.
 */
export const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(function TimePicker(
  {
    value,
    defaultValue,
    onChange,
    format = 'HH:mm',
    use12Hours = false,
    hourStep = 1,
    minuteStep = 1,
    secondStep = 1,
    disabledTime,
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
  const [text, setText] = useState(() => formatTime(current, format, use12Hours));
  const [open, setOpen] = useState(false);
  const interactedOutside = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);
  useImperativeHandle(ref, () => inputRef.current!);

  const field = useFieldProps({ ...rest, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;

  useEffect(() => {
    if (isControlled) setText(formatTime(value, format, use12Hours));
  }, [isControlled, value, format, use12Hours]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (pendingCaret.current === null || !input) return;
    if (document.activeElement === input) input.setSelectionRange(pendingCaret.current, pendingCaret.current);
    pendingCaret.current = null;
  }, [text]);

  const isAllowed = (v: string) => !(disabledTime?.(parseTime(v)!) ?? false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (use12Hours) {
      setText(raw);
      return;
    }
    const caret = e.target.selectionStart ?? raw.length;
    const next = formatTimeTyping(raw, format);
    pendingCaret.current = caretAfterDateFormat(raw.slice(0, caret), next);
    setText(next);
  };

  const commit = (next: string | null) => {
    setText(formatTime(next, format, use12Hours));
    if (!isControlled) setInner(next);
    if (next !== current) onChange?.(next);
  };

  const commitText = () => {
    if (text.trim() === '') return commit(null);
    const parsed = parseTimeInput(text, format);
    if (parsed && isAllowed(parsed)) commit(parsed);
    else setText(formatTime(current, format, use12Hours));
  };

  /** ↑↓: 커서가 있는 부분을 바꾼다. */
  const step = (direction: 1 | -1) => {
    const input = inputRef.current!;
    const caret = input.selectionStart ?? 0;
    const base = parseTime(parseTimeInput(text, format) ?? current) ?? { ...nowTime(minuteStep), second: 0 };
    const segment = segmentAt(text, caret, use12Hours);
    const amount = { meridiem: 1, hour: hourStep, minute: minuteStep, second: secondStep }[segment];
    const next = toTimeValue(stepTime(base, segment, direction * amount), format);
    if (!isAllowed(next)) return;
    pendingCaret.current = caret;
    commit(next);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitText();
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !readOnly && !isDisabled) {
      e.preventDefault();
      if (e.key === 'ArrowDown' && e.altKey) setOpen(true);
      else step(e.key === 'ArrowUp' ? 1 : -1);
    }
    onKeyDown?.(e);
  };

  const initial = parseTime(current) ?? { ...nowTime(minuteStep), second: 0 };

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
            inputMode={use12Hours ? 'text' : 'numeric'}
            autoComplete="off"
            className={cx(inputStyles.input, styles.input)}
            id={field.id}
            aria-describedby={field['aria-describedby']}
            aria-invalid={field['aria-invalid']}
            aria-required={field['aria-required']}
            disabled={isDisabled}
            readOnly={readOnly}
            placeholder={placeholder ?? (use12Hours ? `오전 ${format.replace('HH', 'hh')}` : format)}
            value={text}
            onChange={handleChange}
            onBlur={(e) => {
              commitText();
              onBlur?.(e);
            }}
            onKeyDown={handleKeyDown}
          />
          <Popover.Trigger asChild>
            <button type="button" className={calendarStyles.trigger} aria-label="시각 목록 열기" disabled={isDisabled || readOnly}>
              <ClockIcon />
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
          aria-label="시각 선택"
          onOpenAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={() => {
            interactedOutside.current = true;
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (!interactedOutside.current) inputRef.current?.focus();
          }}
        >
          <TimePanel
            initial={initial}
            format={format}
            use12Hours={use12Hours}
            hourStep={hourStep}
            minuteStep={minuteStep}
            secondStep={secondStep}
            disabledTime={disabledTime}
            onConfirm={(p) => {
              commit(toTimeValue(p, format));
              setOpen(false);
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
});

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
