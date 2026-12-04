import { NumberInput } from '@kbiz-ui/react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { formatDate, parseDate, type DateFormat } from './format';
import type { GridColumn } from './types';
import styles from './DataGrid.module.css';

/** 편집을 끝낸 뒤 이동할 방향 */
export type EditMove = 'down' | 'up' | 'right' | 'left' | null;

export interface CellEditorProps {
  column: GridColumn<never>;
  value: unknown;
  /** 글자를 쳐서 편집을 시작했으면 그 글자 */
  initialText?: string;
  label: string;
  dateFormat: DateFormat;
  onCommit: (value: unknown, move: EditMove) => void;
  onCancel: () => void;
}

/** 편집기 공통 키 처리. 처리했으면 true. */
function handleKeys(e: KeyboardEvent, commit: (move: EditMove) => void, cancel: () => void): boolean {
  if (e.nativeEvent.isComposing || e.keyCode === 229) return false;
  if (e.key === 'Enter') commit(e.shiftKey ? 'up' : 'down');
  else if (e.key === 'Tab') commit(e.shiftKey ? 'left' : 'right');
  else if (e.key === 'Escape') cancel();
  else return false;
  e.preventDefault();
  e.stopPropagation();
  return true;
}

function useAutoFocus<E extends HTMLInputElement | HTMLSelectElement>(selectAll: boolean) {
  const ref = useRef<E>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    if (el instanceof HTMLInputElement) {
      if (selectAll) el.select();
      else el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [selectAll]);
  return ref;
}

function TextEditor({ value, initialText, label, onCommit, onCancel }: CellEditorProps) {
  const [text, setText] = useState(initialText ?? (value == null ? '' : String(value)));
  const ref = useAutoFocus<HTMLInputElement>(initialText === undefined);
  const done = useRef(false);
  const commit = (move: EditMove) => {
    if (done.current) return;
    done.current = true;
    onCommit(text, move);
  };
  return (
    <input
      ref={ref}
      className={styles.editor}
      aria-label={label}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={(e) => handleKeys(e, commit, () => ((done.current = true), onCancel()))}
      onBlur={() => commit(null)}
    />
  );
}

function DateEditor({ value, initialText, label, dateFormat, onCommit, onCancel }: CellEditorProps) {
  const [text, setText] = useState(initialText ?? formatDate(value, dateFormat));
  const ref = useAutoFocus<HTMLInputElement>(initialText === undefined);
  const done = useRef(false);
  const commit = (move: EditMove) => {
    if (done.current) return;
    done.current = true;
    if (text.trim() === '') onCommit(null, move);
    else {
      const parsed = parseDate(text);
      // 올바르지 않은 날짜는 받지 않고 이전 값으로 둔다.
      if (parsed) onCommit(parsed, move);
      else onCancel();
    }
  };
  return (
    <input
      ref={ref}
      className={styles.editor}
      aria-label={`${label} (${dateFormat})`}
      placeholder={dateFormat}
      inputMode="numeric"
      value={text}
      onChange={(e) => setText(e.target.value.replace(/[^\d.\-/]/g, '').slice(0, 10))}
      onKeyDown={(e) => handleKeys(e, commit, () => ((done.current = true), onCancel()))}
      onBlur={() => commit(null)}
    />
  );
}

function NumberEditor({ column, value, initialText, label, onCommit, onCancel }: CellEditorProps) {
  const start = initialText !== undefined ? Number(initialText.replace(/[^\d.-]/g, '')) : value;
  const initial = typeof start === 'number' && Number.isFinite(start) ? start : null;
  const current = useRef<number | null>(initial);
  const ref = useAutoFocus<HTMLInputElement>(initialText === undefined);
  const done = useRef(false);
  const commit = (move: EditMove) => {
    if (done.current) return;
    done.current = true;
    onCommit(current.current, move);
  };
  return (
    <NumberInput
      ref={ref}
      className={styles.numberEditor}
      aria-label={label}
      precision={column.precision ?? 0}
      defaultValue={initial}
      onChange={(v) => (current.current = v)}
      onKeyDown={(e) => handleKeys(e, commit, () => ((done.current = true), onCancel()))}
      onBlur={() => commit(null)}
    />
  );
}

function SelectEditor({ column, value, label, onCommit, onCancel }: CellEditorProps) {
  const [selected, setSelected] = useState(value == null ? '' : String(value));
  const ref = useAutoFocus<HTMLSelectElement>(false);
  const done = useRef(false);
  const commit = (move: EditMove) => {
    if (done.current) return;
    done.current = true;
    onCommit(selected === '' ? null : selected, move);
  };
  return (
    <select
      ref={ref}
      className={styles.editor}
      aria-label={label}
      value={selected}
      onChange={(e) => setSelected(e.target.value)}
      onKeyDown={(e) => handleKeys(e, commit, () => ((done.current = true), onCancel()))}
      onBlur={() => commit(null)}
    >
      <option value="">선택</option>
      {column.options?.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function CellEditor(props: CellEditorProps) {
  switch (props.column.type) {
    case 'number':
      return <NumberEditor {...props} />;
    case 'date':
      return <DateEditor {...props} />;
    case 'select':
      return <SelectEditor {...props} />;
    default:
      return <TextEditor {...props} />;
  }
}
