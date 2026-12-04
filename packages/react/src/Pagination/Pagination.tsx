import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Pagination.module.css';

export interface PaginationProps {
  /** 현재 페이지(제어). 1부터 센다. */
  current?: number;
  /** 처음 페이지(비제어). @default 1 */
  defaultCurrent?: number;
  /** 페이지당 건수(제어) */
  pageSize?: number;
  /** 처음 페이지당 건수(비제어). @default 10 */
  defaultPageSize?: number;
  /** 전체 건수 */
  total: number;
  /** 페이지나 페이지당 건수가 바뀔 때 */
  onChange?: (page: number, pageSize: number) => void;
  /** 페이지당 건수 선택 상자. @default false */
  showSizeChanger?: boolean;
  /** 페이지당 건수 선택지. @default [10, 20, 50, 100] */
  pageSizeOptions?: number[];
  /** 전체 건수 표시. `true`면 "총 1,234건", 함수면 직접 그린다. @default false */
  showTotal?: boolean | ((total: number, range: [number, number]) => ReactNode);
  /** 페이지 번호를 입력해 이동하는 칸. @default false */
  showQuickJumper?: boolean;
  /** 처음·마지막 페이지 버튼. @default true */
  showFirstLast?: boolean;
  /** 간단 모드: `< [3] / 20 >`처럼 입력 칸과 이전·다음만 보인다. @default false */
  simple?: boolean;
  /** 크기. @default 'middle' */
  size?: 'small' | 'middle';
  /** 한 페이지뿐이면 숨긴다. @default false */
  hideOnSinglePage?: boolean;
  /** 비활성 */
  disabled?: boolean;
  /** 화면 읽기 프로그램용 이름. @default '페이지 이동' */
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

export type PageItem = number | 'prev-ellipsis' | 'next-ellipsis';

/**
 * 보일 페이지 번호 목록. 처음·끝 페이지는 늘 보이고, 현재 페이지 앞뒤 2쪽씩 보인다. 사이가 비면 줄임표.
 * 내부용이지만 직접 그리고 싶을 때 쓸 수 있게 내보낸다.
 */
export function getPageItems(current: number, pageCount: number): PageItem[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  let start = Math.max(2, current - 2);
  let end = Math.min(pageCount - 1, current + 2);
  if (current <= 4) {
    start = 2;
    end = 5;
  } else if (current >= pageCount - 3) {
    start = pageCount - 4;
    end = pageCount - 1;
  }
  const items: PageItem[] = [1];
  if (start > 2) items.push('prev-ellipsis');
  for (let p = start; p <= end; p++) items.push(p);
  if (end < pageCount - 1) items.push('next-ellipsis');
  items.push(pageCount);
  return items;
}

const fmt = (n: number) => n.toLocaleString('ko-KR');

/**
 * 페이지 나누기. 목록 아래에 두고 전체 건수·페이지당 건수·바로 가기를 함께 보여 준다.
 *
 * 버튼마다 "3페이지", "다음 페이지"처럼 읽히는 이름이 있고, 현재 페이지는 `aria-current="page"`로 알린다.
 */
export function Pagination({
  current: currentProp,
  defaultCurrent = 1,
  pageSize: pageSizeProp,
  defaultPageSize = 10,
  total,
  onChange,
  showSizeChanger = false,
  pageSizeOptions = [10, 20, 50, 100],
  showTotal = false,
  showQuickJumper = false,
  showFirstLast = true,
  simple = false,
  size = 'middle',
  hideOnSinglePage = false,
  disabled = false,
  className,
  style,
  ...rest
}: PaginationProps) {
  const [innerCurrent, setInnerCurrent] = useState(defaultCurrent);
  const [innerSize, setInnerSize] = useState(defaultPageSize);
  const pageSize = Math.max(1, pageSizeProp ?? innerSize);
  const pageCount = Math.max(1, Math.ceil(Math.max(0, total) / pageSize));
  const current = Math.min(pageCount, Math.max(1, currentProp ?? innerCurrent));
  const [jump, setJump] = useState('');
  const [simpleText, setSimpleText] = useState<string | null>(null);

  if (hideOnSinglePage && pageCount <= 1) return null;

  const go = (page: number, nextSize = pageSize) => {
    const count = Math.max(1, Math.ceil(Math.max(0, total) / nextSize));
    const p = Math.min(count, Math.max(1, Math.round(page)));
    if (p === current && nextSize === pageSize) return;
    if (currentProp === undefined) setInnerCurrent(p);
    if (pageSizeProp === undefined) setInnerSize(nextSize);
    onChange?.(p, nextSize);
  };

  const parsePage = (text: string) => {
    const n = Number(text.replace(/[^0-9]/g, ''));
    return text.trim() && Number.isFinite(n) && n > 0 ? n : null;
  };

  const from = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const to = Math.min(total, current * pageSize);
  const totalNode =
    typeof showTotal === 'function' ? showTotal(total, [from, to]) : showTotal ? <>총 {fmt(total)}건</> : null;

  const navButton = (label: string, target: number, icon: ReactNode, off: boolean) => (
    <li>
      <button
        type="button"
        className={cx(styles.item, styles.nav)}
        aria-label={label}
        disabled={disabled || off}
        onClick={() => go(target)}
      >
        {icon}
      </button>
    </li>
  );

  const atStart = current <= 1;
  const atEnd = current >= pageCount;

  return (
    <nav
      aria-label={rest['aria-label'] ?? '페이지 이동'}
      className={cx(styles.root, size === 'small' && styles.small, disabled && styles.disabled, className)}
      style={style}
    >
      {totalNode != null && <span className={styles.total}>{totalNode}</span>}
      <ul className={styles.list}>
        {!simple && showFirstLast && navButton('처음 페이지', 1, <Chevron dir="left" double />, atStart)}
        {navButton('이전 페이지', current - 1, <Chevron dir="left" />, atStart)}
        {simple ? (
          <li className={styles.simple}>
            <input
              className={styles.input}
              inputMode="numeric"
              aria-label={`페이지 번호 (전체 ${fmt(pageCount)}페이지)`}
              value={simpleText ?? String(current)}
              disabled={disabled}
              onChange={(e) => setSimpleText(e.target.value)}
              onBlur={() => setSimpleText(null)}
              onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
                const p = parsePage(e.currentTarget.value);
                if (p) go(p);
                setSimpleText(null);
              }}
            />
            <span aria-hidden="true">/</span>
            <span aria-hidden="true">{fmt(pageCount)}</span>
          </li>
        ) : (
          getPageItems(current, pageCount).map((item) =>
            typeof item === 'number' ? (
              <li key={item}>
                <button
                  type="button"
                  className={cx(styles.item, item === current && styles.current)}
                  aria-current={item === current ? 'page' : undefined}
                  disabled={disabled}
                  onClick={() => go(item)}
                >
                  {/* 이름이 화면 글자로 시작하게 "2페이지"로 읽힌다(WCAG 2.5.3). */}
                  {fmt(item)}
                  <span className={styles.visuallyHidden}>페이지</span>
                </button>
              </li>
            ) : (
              <li key={item} className={styles.ellipsis} aria-hidden="true">
                …
              </li>
            ),
          )
        )}
        {navButton('다음 페이지', current + 1, <Chevron dir="right" />, atEnd)}
        {!simple && showFirstLast && navButton('마지막 페이지', pageCount, <Chevron dir="right" double />, atEnd)}
      </ul>
      {showSizeChanger && (
        <select
          className={styles.select}
          aria-label="페이지당 건수"
          value={pageSize}
          disabled={disabled}
          onChange={(e) => {
            const nextSize = Number(e.target.value);
            // 보고 있던 첫 행이 새 페이지에도 보이게 한다.
            go(Math.floor(((current - 1) * pageSize) / nextSize) + 1, nextSize);
          }}
        >
          {[...new Set([...pageSizeOptions, pageSize])]
            .sort((a, b) => a - b)
            .map((n) => (
              <option key={n} value={n}>
                {n}건씩
              </option>
            ))}
        </select>
      )}
      {showQuickJumper && !simple && (
        <span className={styles.jumper}>
          <input
            className={styles.input}
            inputMode="numeric"
            aria-label={`이동할 페이지 (1~${fmt(pageCount)})`}
            placeholder="페이지"
            value={jump}
            disabled={disabled}
            onChange={(e) => setJump(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
              e.preventDefault();
              const p = parsePage(jump);
              if (p) go(p);
              setJump('');
            }}
          />
          <span aria-hidden="true">페이지로</span>
        </span>
      )}
    </nav>
  );
}

function Chevron({ dir, double = false }: { dir: 'left' | 'right'; double?: boolean }) {
  const d = dir === 'left' ? 'M9 3 5 7l4 4' : 'M5 3l4 4-4 4';
  const shift = double ? (dir === 'left' ? 2 : -2) : 0;
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform={double ? `translate(${-shift} 0)` : undefined} />
      {double && <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${shift} 0)`} />}
    </svg>
  );
}
