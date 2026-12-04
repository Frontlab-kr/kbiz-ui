import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Popover } from 'radix-ui';
import { Button } from '../Button';
import { useFieldProps } from '../FormField/context';
import inputStyles from '../Input/Input.module.css';
import type { InputSize, InputStatus } from '../Input/Input';
import { cx } from '../utils/cx';
import { Calendar, CalendarIcon } from './Calendar';
import { addDays, addMonths, clampDate, formatDate, parseDateInput, todayISO, type DateFormat } from './date';
import styles from './DatePicker.module.css';
import { isAllowed, useDateTyping } from './useDateText';

/** 기간 값 `[시작일, 종료일]`. 각각 `'YYYY-MM-DD'` 또는 `null`. */
export type DateRange = [string | null, string | null];

/** 기간 빠른 선택 버튼 */
export interface DateRangePreset {
  /** 버튼 글자 */
  label: string;
  /** 누를 때 계산할 기간 `[시작일, 종료일]` */
  range: () => [string, string];
}

/** 기본 빠른 선택: 오늘, 1주, 1개월, 3개월. 모두 오늘에서 거꾸로 센다. */
export const defaultDateRangePresets: DateRangePreset[] = [
  { label: '오늘', range: () => [todayISO(), todayISO()] },
  { label: '1주', range: () => [addDays(todayISO(), -7), todayISO()] },
  { label: '1개월', range: () => [addMonths(todayISO(), -1), todayISO()] },
  { label: '3개월', range: () => [addMonths(todayISO(), -3), todayISO()] },
];

export interface DateRangePickerProps {
  /** 값(제어). `[시작일, 종료일]` */
  value?: DateRange;
  /** 처음 값(비제어). */
  defaultValue?: DateRange;
  /** 기간이 확정될 때. 시작일이 종료일보다 늦으면 서로 바꿔서 넘긴다. */
  onChange?: (value: DateRange) => void;
  /** 화면 표시 형식. @default 'YYYY.MM.DD' */
  format?: DateFormat;
  /** 고를 수 있는 가장 이른 날짜 `'YYYY-MM-DD'` */
  min?: string;
  /** 고를 수 있는 가장 늦은 날짜 `'YYYY-MM-DD'` */
  max?: string;
  /** 고를 수 없는 날짜 */
  disabledDate?: (date: string) => boolean;
  /** 공휴일. `{ '2026-12-25': '성탄절' }`처럼 날짜와 이름을 넘기면 달력에 일요일 색으로 표시하고 이름을 읽어 준다. 고를 수는 있다. */
  holidays?: Record<string, string>;
  /** 빠른 선택 버튼. `false`면 숨긴다. @default 오늘·1주·1개월·3개월 */
  presets?: DateRangePreset[] | false;
  /** 크기. @default 'middle' */
  size?: InputSize;
  /** 검증 상태 */
  status?: InputStatus;
  disabled?: boolean;
  readOnly?: boolean;
  /** 폼 제출용 이름 `[시작일 이름, 종료일 이름]`. 값은 `YYYY-MM-DD`로 전송된다. */
  name?: [string, string];
  /** 시작일 입력 id. FormField 안에서는 자동으로 정해진다. */
  id?: string;
  /** 기간의 이름. FormField 없이 쓸 때 입력 이름이 "{이름} 시작일"이 된다. */
  'aria-label'?: string;
  /** 바깥 영역(입력 상자 + 빠른 선택)에 붙는 클래스 */
  className?: string;
  style?: CSSProperties;
}

const EMPTY: DateRange = [null, null];

function normalize([s, e]: DateRange): DateRange {
  return s && e && s > e ? [e, s] : [s, e];
}

/** FormField 라벨(label[for=id])의 id를 찾아 둔다. 시작일·종료일 입력 이름에 라벨을 함께 쓰기 위해서다. */
function useLabelId(id: string | undefined): string | undefined {
  const [labelId, setLabelId] = useState<string>();
  useLayoutEffect(() => {
    if (!id) return;
    const label = Array.from(document.querySelectorAll('label')).find((l) => l.htmlFor === id);
    if (!label) return;
    if (!label.id) label.id = `${id}-label`;
    setLabelId(label.id);
  }, [id]);
  return labelId;
}

/**
 * 기간 입력(시작일 ~ 종료일)과 빠른 선택(오늘·1주·1개월·3개월).
 *
 * 달력에서 두 날짜를 차례로 누르면 기간이 정해진다. 순서가 거꾸로면 자동으로 바꾼다.
 */
export function DateRangePicker({
  value,
  defaultValue,
  onChange,
  format = 'YYYY.MM.DD',
  min,
  max,
  disabledDate,
  holidays,
  presets = defaultDateRangePresets,
  size = 'middle',
  status,
  disabled,
  readOnly,
  name,
  id,
  'aria-label': ariaLabel,
  className,
  style,
}: DateRangePickerProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = useState<DateRange>(defaultValue ?? EMPTY);
  const current = isControlled ? value : inner;
  const [startText, setStartText] = useState(() => formatDate(current[0], format));
  const [endText, setEndText] = useState(() => formatDate(current[1], format));
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const interactedOutside = useRef(false);
  const startTyping = useDateTyping(format, setStartText, startText);
  const endTyping = useDateTyping(format, setEndText, endText);

  const field = useFieldProps({ id, disabled, invalid: status === 'error' });
  const isDisabled = field.disabled ?? false;
  const resolvedStatus: InputStatus | undefined = field.invalid ? 'error' : status;
  const labelId = useLabelId(field.id);
  const autoId = useId();
  const startTextId = `${autoId}-start`;
  const endTextId = `${autoId}-end`;

  useEffect(() => {
    if (!isControlled) return;
    setStartText(formatDate(value[0], format));
    setEndText(formatDate(value[1], format));
  }, [isControlled, value?.[0], value?.[1], format]); // eslint-disable-line react-hooks/exhaustive-deps

  const commit = (next: DateRange) => {
    const n = normalize(next);
    setStartText(formatDate(n[0], format));
    setEndText(formatDate(n[1], format));
    if (!isControlled) setInner(n);
    if (n[0] !== current[0] || n[1] !== current[1]) onChange?.(n);
  };

  /** 한쪽 입력을 확정한다. 잘못된 글자는 되돌린다. */
  const commitSide = (side: 0 | 1) => {
    const text = side === 0 ? startText : endText;
    let parsed: string | null;
    if (text.trim() === '') parsed = null;
    else {
      parsed = parseDateInput(text);
      if (!parsed || !isAllowed(parsed, min, max, disabledDate)) {
        (side === 0 ? setStartText : setEndText)(formatDate(current[side], format));
        return;
      }
    }
    commit(side === 0 ? [parsed, current[1]] : [current[0], parsed]);
  };

  const sideLabel = (text: string) => (labelId ? undefined : ariaLabel ? `${ariaLabel} ${text}` : text);
  const sideLabelledBy = (textId: string) => (labelId ? `${labelId} ${textId}` : undefined);

  const inputProps = {
    type: 'text',
    inputMode: 'numeric' as const,
    autoComplete: 'off',
    placeholder: format,
    disabled: isDisabled,
    readOnly,
    'aria-describedby': field['aria-describedby'],
    'aria-invalid': field['aria-invalid'],
    'aria-required': field['aria-required'],
    className: cx(inputStyles.input, styles.input, styles.rangeInput),
  };

  const onInputKeyDown = (side: 0 | 1) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitSide(side);
    if (e.key === 'ArrowDown' && e.altKey && !readOnly && !isDisabled) {
      e.preventDefault();
      setDraft(null);
      setOpen(true);
    }
  };

  const presetList = presets === false ? [] : presets;

  return (
    <div className={cx(styles.wrapper, className)} style={style}>
      <Popover.Root
        open={open}
        onOpenChange={(next) => {
          if (next) interactedOutside.current = false;
          setDraft(null);
          setOpen(next);
        }}
      >
        <Popover.Anchor asChild>
          <span
            className={cx(
              inputStyles.root,
              styles.range,
              resolvedStatus && inputStyles[resolvedStatus],
              size !== 'middle' && inputStyles[size],
              readOnly && inputStyles.readOnly,
              isDisabled && inputStyles.disabled,
            )}
          >
            <span id={startTextId} className={styles.visuallyHidden}>
              시작일
            </span>
            <span id={endTextId} className={styles.visuallyHidden}>
              종료일
            </span>
            <input
              {...inputProps}
              ref={startTyping.ref}
              id={field.id}
              aria-label={sideLabel('시작일')}
              aria-labelledby={sideLabelledBy(startTextId)}
              value={startText}
              onChange={startTyping.onChange}
              onBlur={() => commitSide(0)}
              onKeyDown={onInputKeyDown(0)}
            />
            <span className={styles.tilde} aria-hidden="true">
              ~
            </span>
            <input
              {...inputProps}
              ref={endTyping.ref}
              aria-label={sideLabel('종료일')}
              aria-labelledby={sideLabelledBy(endTextId)}
              value={endText}
              onChange={endTyping.onChange}
              onBlur={() => commitSide(1)}
              onKeyDown={onInputKeyDown(1)}
            />
            <Popover.Trigger asChild>
              <button type="button" className={styles.trigger} aria-label="달력 열기" disabled={isDisabled || readOnly}>
                <CalendarIcon />
              </button>
            </Popover.Trigger>
            {name && (
              <>
                <input type="hidden" name={name[0]} value={current[0] ?? ''} />
                <input type="hidden" name={name[1]} value={current[1] ?? ''} />
              </>
            )}
          </span>
        </Popover.Anchor>
        <Popover.Portal>
          <Popover.Content
            className={styles.popup}
            align="start"
            sideOffset={4}
            aria-label={draft ? '종료일 선택' : '시작일 선택'}
            onOpenAutoFocus={(e) => e.preventDefault()}
            onInteractOutside={() => {
              interactedOutside.current = true;
            }}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              if (!interactedOutside.current) startTyping.ref.current?.focus();
            }}
          >
            <Calendar
              rangeStart={draft ?? current[0]}
              rangeEnd={draft ? null : current[1]}
              initialFocus={clampDate(current[0] ?? todayISO(), min, max)}
              min={min}
              max={max}
              disabledDate={disabledDate}
              holidays={holidays}
              onSelect={(d) => {
                if (draft === null) {
                  setDraft(d);
                  return;
                }
                commit([draft, d]);
                setDraft(null);
                setOpen(false);
              }}
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {presetList.length > 0 && (
        <div role="group" aria-label="기간 빠른 선택" className={styles.presets}>
          {presetList.map((p) => {
            const [s, e] = p.range().map((d) => clampDate(d, min, max)) as [string, string];
            const active = current[0] === s && current[1] === e;
            return (
              <Button
                key={p.label}
                size={size === 'large' ? 'middle' : 'small'}
                type={active ? 'primary' : 'default'}
                aria-pressed={active}
                disabled={isDisabled || readOnly}
                onClick={() => commit([s, e])}
              >
                {p.label}
              </Button>
            );
          })}
        </div>
      )}
    </div>
  );
}
