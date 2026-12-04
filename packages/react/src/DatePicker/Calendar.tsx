import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../utils/cx';
import { addDays, addMonths, addYears, clampDate, dayLabel, dayOfWeek, monthMatrix, parseISO, todayISO, WEEKDAYS } from './date';
import styles from './DatePicker.module.css';

export interface CalendarProps {
  /** 선택된 날짜 (단일) */
  selected?: string | null;
  /** 기간 시작·끝 (기간 강조) */
  rangeStart?: string | null;
  rangeEnd?: string | null;
  /** 처음 포커스할 날짜 */
  initialFocus: string;
  min?: string;
  max?: string;
  disabledDate?: (date: string) => boolean;
  holidays?: Record<string, string>;
  onSelect: (date: string) => void;
}

/** 달력 표. WAI-ARIA 날짜 선택 대화상자 패턴의 키보드 동작을 따른다. 내부용. */
export function Calendar({ selected, rangeStart, rangeEnd, initialFocus, min, max, disabledDate, holidays, onSelect }: CalendarProps) {
  const [focused, setFocused] = useState(initialFocus);
  const titleId = useId();
  const gridRef = useRef<HTMLTableElement>(null);
  const focusGrid = useRef(true);
  const today = todayISO();
  const view = parseISO(focused)!;

  useEffect(() => {
    if (!focusGrid.current) return;
    focusGrid.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)?.focus();
  }, [focused]);

  const isDisabled = (d: string) => (min !== undefined && d < min) || (max !== undefined && d > max) || (disabledDate?.(d) ?? false);

  const moveTo = (next: string, keepFocus = true) => {
    focusGrid.current = keepFocus;
    setFocused(clampDate(next, min, max));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTableElement>) => {
    const dow = dayOfWeek(focused);
    const map: Record<string, () => string> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -dow),
      End: () => addDays(focused, 6 - dow),
      PageUp: () => (e.shiftKey ? addYears(focused, -1) : addMonths(focused, -1)),
      PageDown: () => (e.shiftKey ? addYears(focused, 1) : addMonths(focused, 1)),
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    moveTo(fn());
  };

  const lo = rangeStart && rangeEnd ? (rangeStart < rangeEnd ? rangeStart : rangeEnd) : null;
  const hi = rangeStart && rangeEnd ? (rangeStart < rangeEnd ? rangeEnd : rangeStart) : null;

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button type="button" className={styles.nav} aria-label="이전 해" onClick={() => moveTo(addYears(focused, -1), false)}>
          <Chevron double dir="left" />
        </button>
        <button type="button" className={styles.nav} aria-label="이전 달" onClick={() => moveTo(addMonths(focused, -1), false)}>
          <Chevron dir="left" />
        </button>
        <div id={titleId} className={styles.title} aria-live="polite">
          {view.year}년 {view.month}월
        </div>
        <button type="button" className={styles.nav} aria-label="다음 달" onClick={() => moveTo(addMonths(focused, 1), false)}>
          <Chevron dir="right" />
        </button>
        <button type="button" className={styles.nav} aria-label="다음 해" onClick={() => moveTo(addYears(focused, 1), false)}>
          <Chevron double dir="right" />
        </button>
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={titleId} className={styles.grid} onKeyDown={onKeyDown}>
        <thead>
          <tr>
            {WEEKDAYS.map((w, i) => (
              <th key={w} scope="col" abbr={`${w}요일`} className={cx(i === 0 && styles.sun, i === 6 && styles.sat)}>
                {w}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthMatrix(view.year, view.month).map((week) => (
            <tr key={week[0]}>
              {week.map((d, i) => {
                const inMonth = parseISO(d)!.month === view.month;
                const isSelected = d === selected || d === rangeStart || d === rangeEnd;
                const inRange = lo !== null && hi !== null && d > lo && d < hi;
                const disabled = isDisabled(d);
                const holiday = holidays?.[d];
                return (
                  <td key={d} aria-selected={isSelected || undefined} className={cx(inRange && styles.inRange)}>
                    <button
                      type="button"
                      data-date={d}
                      tabIndex={d === focused ? 0 : -1}
                      title={holiday}
                      aria-current={d === today ? 'date' : undefined}
                      aria-disabled={disabled || undefined}
                      className={cx(
                        styles.day,
                        !inMonth && styles.outside,
                        inMonth && (i === 0 || holiday) && styles.sun,
                        inMonth && i === 6 && styles.sat,
                        d === today && styles.today,
                        isSelected && styles.selected,
                        disabled && styles.dayDisabled,
                      )}
                      onClick={() => {
                        if (disabled) return;
                        setFocused(d);
                        onSelect(d);
                      }}
                    >
                      {/* 화면에는 숫자만, 읽을 때는 "25일 2026년 12월 금요일"처럼 화면 글자로 시작하게 한다(WCAG 2.5.3 라벨과 이름 일치). */}
                      <span aria-hidden="true">{parseISO(d)!.day}</span>
                      <span className={styles.visuallyHidden}>{dayLabel(d, holiday)}</span>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Chevron({ dir, double = false }: { dir: 'left' | 'right'; double?: boolean }) {
  const d = dir === 'left' ? 'M9 3 5 7l4 4' : 'M5 3l4 4-4 4';
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform={double ? `translate(${dir === 'left' ? -2 : 2} 0)` : undefined} />
      {double && (
        <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${dir === 'left' ? 2 : -2} 0)`} />
      )}
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect x="2" y="3" width="12" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
