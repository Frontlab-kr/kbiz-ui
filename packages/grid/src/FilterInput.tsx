import { useRef, useState, type KeyboardEvent } from 'react';
import type { GridColumn } from './types';
import styles from './DataGrid.module.css';

interface FilterInputProps<T> {
  column: GridColumn<T>;
  value: string;
  onChange: (value: string) => void;
  /** 아래 방향키로 본문 첫 행으로 */
  onExit: () => void;
}

/**
 * 열 필터 입력. 글자 열은 입력하는 대로 걸러 내되, 한글 조합 중에는 걸러 내지 않고 조합이 끝나면 반영한다.
 * 선택·체크 열은 고르는 목록이다.
 */
export function FilterInput<T>({ column, value, onChange, onExit }: FilterInputProps<T>) {
  const [text, setText] = useState(value);
  const composing = useRef(false);
  const label = `${column.title} 필터`;

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' && e.currentTarget instanceof HTMLInputElement) {
      e.preventDefault();
      onExit();
    } else if (e.key === 'Escape' && e.currentTarget instanceof HTMLInputElement && text) {
      e.preventDefault();
      setText('');
      onChange('');
    }
  };

  if (column.type === 'select' || column.type === 'checkbox') {
    const options = column.type === 'checkbox' ? [{ value: 'Y', label: '예' }, { value: 'N', label: '아니요' }] : (column.options ?? []);
    return (
      <select className={styles.filterControl} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown}>
        <option value="">전체</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <input
      type="search"
      className={styles.filterControl}
      aria-label={label}
      placeholder="검색"
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        if (!composing.current && !(e.nativeEvent as InputEvent).isComposing) onChange(e.target.value);
      }}
      onCompositionStart={() => {
        composing.current = true;
      }}
      onCompositionEnd={(e) => {
        composing.current = false;
        onChange(e.currentTarget.value);
      }}
      onKeyDown={onKeyDown}
    />
  );
}
