import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../utils/cx';
import calendarStyles from '../DatePicker/DatePicker.module.css';
import { addMonthValue, clampMonth, currentMonth, parseMonth, toMonthValue } from './month';
import styles from './MonthPicker.module.css';

export interface MonthGridProps {
  selected?: string | null;
  initialFocus: string;
  min?: string;
  max?: string;
  disabledMonth?: (month: string) => boolean;
  onSelect: (month: string) => void;
}

const COLS = 3;
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

/** 월 선택 표(4행 3열). WAI-ARIA grid 패턴의 키보드 동작을 따른다. 내부용. */
export function MonthGrid({ selected, initialFocus, min, max, disabledMonth, onSelect }: MonthGridProps) {
  const [focused, setFocused] = useState(initialFocus);
  const titleId = useId();
  const gridRef = useRef<HTMLTableElement>(null);
  const focusGrid = useRef(true);
  const thisMonth = currentMonth();
  const year = parseMonth(focused)!.year;

  useEffect(() => {
    if (!focusGrid.current) return;
    focusGrid.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-month="${focused}"]`)?.focus();
  }, [focused]);

  const isDisabled = (m: string) => (min !== undefined && m < min) || (max !== undefined && m > max) || (disabledMonth?.(m) ?? false);

  const moveTo = (next: string, keepFocus = true) => {
    focusGrid.current = keepFocus;
    setFocused(clampMonth(next, min, max));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTableElement>) => {
    const col = (parseMonth(focused)!.month - 1) % COLS;
    const map: Record<string, () => string> = {
      ArrowLeft: () => addMonthValue(focused, -1),
      ArrowRight: () => addMonthValue(focused, 1),
      ArrowUp: () => addMonthValue(focused, -COLS),
      ArrowDown: () => addMonthValue(focused, COLS),
      Home: () => addMonthValue(focused, -col),
      End: () => addMonthValue(focused, COLS - 1 - col),
      PageUp: () => addMonthValue(focused, -12),
      PageDown: () => addMonthValue(focused, 12),
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    moveTo(fn());
  };

  const rows = [0, 1, 2, 3].map((r) => MONTHS.slice(r * COLS, r * COLS + COLS));

  return (
    <div className={styles.panel}>
      <div className={calendarStyles.header}>
        <button type="button" className={calendarStyles.nav} aria-label="이전 해" onClick={() => moveTo(addMonthValue(focused, -12), false)}>
          <Chevron dir="left" />
        </button>
        <div id={titleId} className={calendarStyles.title} aria-live="polite">
          {year}년
        </div>
        <button type="button" className={calendarStyles.nav} aria-label="다음 해" onClick={() => moveTo(addMonthValue(focused, 12), false)}>
          <Chevron dir="right" />
        </button>
      </div>
      <table ref={gridRef} role="grid" aria-labelledby={titleId} className={styles.grid} onKeyDown={onKeyDown}>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((month) => {
                const m = toMonthValue(year, month);
                const isSelected = m === selected;
                const disabled = isDisabled(m);
                return (
                  <td key={m} aria-selected={isSelected || undefined}>
                    <button
                      type="button"
                      data-month={m}
                      tabIndex={m === focused ? 0 : -1}
                      aria-current={m === thisMonth ? 'date' : undefined}
                      aria-disabled={disabled || undefined}
                      className={cx(
                        styles.month,
                        m === thisMonth && styles.current,
                        isSelected && styles.selected,
                        disabled && styles.disabled,
                      )}
                      onClick={() => {
                        if (disabled) return;
                        setFocused(m);
                        onSelect(m);
                      }}
                    >
                      {month}월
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

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      <path d={dir === 'left' ? 'M9 3 5 7l4 4' : 'M5 3l4 4-4 4'} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
