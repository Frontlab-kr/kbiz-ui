import { useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { cx } from '../utils/cx';
import { hasSeconds, nowTime, type TimeFormat, type TimeParts } from './time';
import styles from './TimePicker.module.css';

export interface TimePanelProps {
  initial: TimeParts;
  format: TimeFormat;
  use12Hours: boolean;
  hourStep: number;
  minuteStep: number;
  secondStep: number;
  disabledTime?: (value: TimeParts) => boolean;
  onConfirm: (value: TimeParts) => void;
}

interface Column {
  key: 'meridiem' | 'hour' | 'minute' | 'second';
  label: string;
  options: Array<{ value: number; label: string }>;
  get: (p: TimeParts) => number;
  set: (p: TimeParts, v: number) => TimeParts;
}

const range = (n: number, step: number) => Array.from({ length: Math.ceil(n / step) }, (_, i) => i * step);
const pad = (n: number) => String(n).padStart(2, '0');

/** 시·분·초를 세로 목록(listbox)으로 고르는 팝업 내용. 내부용. */
export function TimePanel({ initial, format, use12Hours, hourStep, minuteStep, secondStep, disabledTime, onConfirm }: TimePanelProps) {
  const [draft, setDraft] = useState(initial);
  const baseId = useId();
  const firstRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    firstRef.current?.focus();
  }, []);

  const columns: Column[] = [];
  if (use12Hours) {
    columns.push({
      key: 'meridiem',
      label: '오전/오후',
      options: [
        { value: 0, label: '오전' },
        { value: 1, label: '오후' },
      ],
      get: (p) => (p.hour < 12 ? 0 : 1),
      set: (p, v) => ({ ...p, hour: (p.hour % 12) + v * 12 }),
    });
    columns.push({
      key: 'hour',
      label: '시',
      options: range(12, hourStep).map((h) => ({ value: h, label: pad(h === 0 ? 12 : h) })),
      get: (p) => p.hour % 12,
      set: (p, v) => ({ ...p, hour: v + (p.hour < 12 ? 0 : 12) }),
    });
  } else {
    columns.push({
      key: 'hour',
      label: '시',
      options: range(24, hourStep).map((h) => ({ value: h, label: pad(h) })),
      get: (p) => p.hour,
      set: (p, v) => ({ ...p, hour: v }),
    });
  }
  columns.push({
    key: 'minute',
    label: '분',
    options: range(60, minuteStep).map((m) => ({ value: m, label: pad(m) })),
    get: (p) => p.minute,
    set: (p, v) => ({ ...p, minute: v }),
  });
  if (hasSeconds(format)) {
    columns.push({
      key: 'second',
      label: '초',
      options: range(60, secondStep).map((s) => ({ value: s, label: pad(s) })),
      get: (p) => p.second,
      set: (p, v) => ({ ...p, second: v }),
    });
  }

  const invalid = disabledTime?.(draft) ?? false;
  const confirm = () => {
    if (!invalid) onConfirm(draft);
  };

  return (
    <div className={styles.panel}>
      <div className={styles.columns}>
        {columns.map((col, ci) => (
          <TimeColumn
            key={col.key}
            listRef={ci === 0 ? firstRef : undefined}
            idPrefix={`${baseId}-${col.key}`}
            column={col}
            draft={draft}
            onChange={setDraft}
            onEnter={confirm}
          />
        ))}
      </div>
      <div className={styles.footer}>
        <button type="button" className={styles.footerButton} onClick={() => setDraft(nowTime(minuteStep))}>
          지금
        </button>
        <button type="button" className={cx(styles.footerButton, styles.ok)} disabled={invalid} onClick={confirm}>
          확인
        </button>
      </div>
    </div>
  );
}

function TimeColumn({
  column,
  draft,
  idPrefix,
  listRef,
  onChange,
  onEnter,
}: {
  column: Column;
  draft: TimeParts;
  idPrefix: string;
  listRef?: RefObject<HTMLUListElement | null>;
  onChange: (p: TimeParts) => void;
  onEnter: () => void;
}) {
  const ownRef = useRef<HTMLUListElement>(null);
  const ref = listRef ?? ownRef;
  const current = column.get(draft);
  // 간격에 맞지 않는 값(예: 5분 간격인데 07분)이면 가장 가까운 앞 칸을 활성으로 둔다.
  let index = column.options.findIndex((o) => o.value === current);
  if (index < 0) index = Math.max(0, column.options.filter((o) => o.value < current).length - 1);
  const activeId = `${idPrefix}-${index}`;

  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[id="${activeId}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeId, ref]);

  const select = (i: number) => {
    const opt = column.options[Math.max(0, Math.min(column.options.length - 1, i))]!;
    onChange(column.set(draft, opt.value));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const map: Record<string, () => void> = {
      ArrowUp: () => select(index - 1),
      ArrowDown: () => select(index + 1),
      Home: () => select(0),
      End: () => select(column.options.length - 1),
      PageUp: () => select(index - 5),
      PageDown: () => select(index + 5),
      Enter: onEnter,
    };
    const fn = map[e.key];
    if (!fn) return;
    e.preventDefault();
    fn();
  };

  return (
    <ul
      ref={ref}
      role="listbox"
      tabIndex={0}
      aria-label={column.label}
      aria-activedescendant={activeId}
      className={styles.column}
      onKeyDown={onKeyDown}
    >
      {column.options.map((o, i) => (
        <li
          key={o.value}
          id={`${idPrefix}-${i}`}
          role="option"
          aria-selected={i === index}
          className={cx(styles.option, i === index && styles.optionSelected)}
          onClick={() => select(i)}
        >
          {o.label}
        </li>
      ))}
    </ul>
  );
}
