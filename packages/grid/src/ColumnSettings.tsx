import { useEffect, useId, useRef, useState } from 'react';
import { leafKeys, topId } from './columnState';
import type { GridColumn } from './types';
import styles from './DataGrid.module.css';

interface ColumnSettingsProps<T> {
  /** 저장된 순서를 적용한 맨 위 단계 열(숨긴 열 포함) */
  columns: GridColumn<T>[];
  hidden: ReadonlySet<string>;
  onToggle: (key: string, visible: boolean) => void;
  onMove: (id: string, delta: -1 | 1) => void;
  onReset: () => void;
}

/** 열 보이기·순서 설정. 버튼을 누르면 아래에 패널이 열린다(비모달). Esc나 바깥을 누르면 닫힌다. */
export function ColumnSettings<T>({ columns, hidden, onToggle, onMove, onReset }: ColumnSettingsProps<T>) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('input, button')?.focus();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const allLeaves = columns.flatMap((c) => leafKeys(c));
  const visibleCount = allLeaves.filter((k) => !hidden.has(k)).length;

  const checkbox = (col: GridColumn<T>) => {
    const key = col.key!;
    const visible = !hidden.has(key);
    return (
      <label className={styles.settingsCheck}>
        <input
          type="checkbox"
          checked={visible}
          // 마지막 남은 열은 숨길 수 없다.
          disabled={visible && visibleCount <= 1}
          onChange={(e) => onToggle(key, e.target.checked)}
        />
        {col.title}
      </label>
    );
  };

  return (
    <div className={styles.settings}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toolButton}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M2 3h12M2 8h12M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="5" cy="3" r="1.6" fill="var(--kb-color-bg)" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="11" cy="8" r="1.6" fill="var(--kb-color-bg)" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="7" cy="13" r="1.6" fill="var(--kb-color-bg)" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        열 설정
      </button>
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label="열 설정"
          className={styles.settingsPanel}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation();
              setOpen(false);
              buttonRef.current?.focus();
            }
          }}
        >
          <ul className={styles.settingsList}>
            {columns.map((col, i) => {
              const id = topId(col);
              return (
                <li key={id} className={styles.settingsItem}>
                  <div className={styles.settingsRow}>
                    {col.children?.length ? <span className={styles.settingsGroup}>{col.title}</span> : checkbox(col)}
                    <span className={styles.settingsMove}>
                      <button type="button" className={styles.moveButton} aria-label={`${col.title} 앞으로`} disabled={i === 0} onClick={() => onMove(id, -1)}>
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
                          <path d="M2 6.5 5 3.5l3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className={styles.moveButton}
                        aria-label={`${col.title} 뒤로`}
                        disabled={i === columns.length - 1}
                        onClick={() => onMove(id, 1)}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
                          <path d="M2 3.5 5 6.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    </span>
                  </div>
                  {col.children?.length ? (
                    <ul className={styles.settingsChildren}>
                      {flatLeaves(col.children).map((c) => (
                        <li key={c.key}>{checkbox(c)}</li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <div className={styles.settingsFoot}>
            <button type="button" className={styles.toolButton} onClick={onReset}>
              처음대로
            </button>
            <button
              type="button"
              className={styles.toolButton}
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function flatLeaves<T>(cols: GridColumn<T>[]): GridColumn<T>[] {
  return cols.flatMap((c) => (c.children?.length ? flatLeaves(c.children) : c.key ? [c] : []));
}
