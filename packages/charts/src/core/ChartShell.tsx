import { useId, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import styles from './Chart.module.css';
import { useWidth } from './useWidth';

export interface LegendItem {
  key: string;
  name: string;
  color: string;
  /** 범례 표시 모양. 선 계열은 'line' */
  shape?: 'square' | 'line';
}

export interface ChartTable {
  /** 첫 열 머리글(항목 이름) */
  head: string;
  /** 값 열 머리글 */
  columns: string[];
  rows: Array<{ label: string; values: string[] }>;
}

export interface ChartShellProps {
  label: string;
  description?: ReactNode;
  height: number;
  legend?: LegendItem[];
  hidden?: Set<string>;
  onToggle?: (key: string) => void;
  legendPosition?: 'top' | 'bottom' | 'right';
  table?: ChartTable;
  showTable?: boolean;
  /** 화면 낭독기용 요약(최저·최고 등) */
  summary: string;
  /** 키보드로 옮겨 다닐 항목 수 */
  count: number;
  active: number | null;
  onActiveChange: (index: number | null) => void;
  /** 키보드로 항목을 옮겼을 때 읽을 글자 */
  announce: (index: number) => string;
  onActivate?: (index: number) => void;
  /** 그리기. 측정한 너비를 받는다. */
  render: (width: number) => ReactNode;
  /** 툴팁. 그리기(`render`)가 끝난 뒤 불려 그때 잡은 좌표를 쓸 수 있다. */
  tooltip?: (width: number) => { x: number; y: number; content: ReactNode } | null;
  emptyText?: ReactNode;
  empty?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * 모든 차트가 쓰는 틀: 범례, 그림 영역(키보드 탐색·툴팁·안내), 표로 보기.
 */
export function ChartShell(props: ChartShellProps) {
  const {
    label,
    description,
    height,
    legend,
    hidden,
    onToggle,
    legendPosition = 'top',
    table,
    showTable = true,
    summary,
    count,
    active,
    onActiveChange,
    announce,
    onActivate,
    render,
    tooltip,
    emptyText = '표시할 데이터가 없습니다.',
    empty = false,
    className,
    style,
  } = props;
  const id = useId();
  const [plotRef, width] = useWidth<HTMLDivElement>();
  const [live, setLive] = useState('');

  // 그리기를 먼저 해야 툴팁이 그때 계산한 좌표를 쓸 수 있다.
  const drawing = empty ? null : render(width);
  const tip = empty ? null : (tooltip?.(width) ?? null);

  const move = (next: number) => {
    const i = Math.max(0, Math.min(count - 1, next));
    onActiveChange(i);
    setLive(announce(i));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!count) return;
    const cur = active ?? -1;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        move(cur + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        move(cur < 0 ? count - 1 : cur - 1);
        break;
      case 'Home':
        move(0);
        break;
      case 'End':
        move(count - 1);
        break;
      case 'Escape':
        if (active === null) return;
        onActiveChange(null);
        break;
      case 'Enter':
      case ' ':
        if (active === null || !onActivate) return;
        onActivate(active);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  const legendEl =
    legend && legend.length > 0 ? (
      <ul className={styles.legend} aria-label={`${label} 범례`}>
        {legend.map((item) => {
          const off = hidden?.has(item.key) ?? false;
          const visibleCount = legend.filter((l) => !hidden?.has(l.key)).length;
          return (
            <li key={item.key}>
              {onToggle ? (
                <button
                  type="button"
                  className={styles.legendItem}
                  aria-pressed={!off}
                  // 하나는 남겨 둔다(모두 끄면 빈 차트가 된다).
                  disabled={!off && visibleCount <= 1}
                  onClick={() => onToggle(item.key)}
                >
                  <span className={item.shape === 'line' ? styles.swatchLine : styles.swatch} style={{ background: item.color }} aria-hidden="true" />
                  {item.name}
                </button>
              ) : (
                <span className={styles.legendItem}>
                  <span className={item.shape === 'line' ? styles.swatchLine : styles.swatch} style={{ background: item.color }} aria-hidden="true" />
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    ) : null;

  return (
    <figure className={[styles.root, legendPosition === 'right' && styles.legendRight, className].filter(Boolean).join(' ')} style={style}>
      {legendPosition === 'top' && legendEl}
      <div className={styles.body}>
        <div
          ref={plotRef}
          className={styles.plot}
          style={{ height }}
          role="group"
          aria-roledescription="차트"
          aria-label={label}
          aria-describedby={`${id}-summary ${id}-hint`}
          tabIndex={empty ? undefined : 0}
          onKeyDown={onKeyDown}
          onBlur={() => onActiveChange(null)}
        >
          {empty ? (
            <p className={styles.empty}>{emptyText}</p>
          ) : (
            <>
              {drawing}
              {tip && (
                <div
                  className={styles.tooltip}
                  aria-hidden="true"
                  style={{
                    left: Math.min(Math.max(tip.x, 8), Math.max(8, width - 8)),
                    top: tip.y,
                    transform: `translate(${tip.x > width / 2 ? 'calc(-100% - 12px)' : '12px'}, -50%)`,
                  }}
                >
                  {tip.content}
                </div>
              )}
            </>
          )}
          <span id={`${id}-summary`} className={styles.srOnly}>
            {summary}
          </span>
          <span id={`${id}-hint`} className={styles.srOnly}>
            {count > 1 ? '방향키로 항목을 옮기며 값을 들을 수 있습니다.' : ''}
          </span>
          <span className={styles.srOnly} aria-live="polite">
            {live}
          </span>
        </div>
        {legendPosition !== 'top' && legendEl}
      </div>
      {description != null && <figcaption className={styles.description}>{description}</figcaption>}
      {showTable && table && !empty && (
        <details className={styles.tableToggle}>
          <summary>표로 보기</summary>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <caption className={styles.srOnly}>{label}</caption>
              <thead>
                <tr>
                  <th scope="col">{table.head}</th>
                  {table.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((r, i) => (
                  <tr key={`${r.label}-${i}`}>
                    <th scope="row">{r.label}</th>
                    {r.values.map((v, j) => (
                      <td key={j}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </figure>
  );
}

/** 툴팁 안의 한 줄(색 표시 + 이름 + 값) */
export function TooltipRow({ color, name, value, shape }: { color: string; name: string; value: string; shape?: 'square' | 'line' }) {
  return (
    <div className={styles.tooltipRow}>
      <span className={shape === 'line' ? styles.swatchLine : styles.swatch} style={{ background: color }} />
      <span className={styles.tooltipName}>{name}</span>
      <span className={styles.tooltipValue}>{value}</span>
    </div>
  );
}

export function TooltipTitle({ children }: { children: ReactNode }) {
  return <div className={styles.tooltipTitle}>{children}</div>;
}
