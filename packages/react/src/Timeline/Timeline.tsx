import { forwardRef, type CSSProperties, type Key, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Timeline.module.css';

export type TimelineColor = 'primary' | 'success' | 'warning' | 'danger' | 'gray';

export interface TimelineItem {
  /** React key. 없으면 순서 번호를 쓴다. */
  key?: Key;
  /** 내용(처리 내용·처리자 등) */
  children: ReactNode;
  /** 날짜·시각 같은 보조 열. 하나라도 있으면 왼쪽에 날짜 열이 생긴다(`YYYY.MM.DD HH:mm` 권장). */
  label?: ReactNode;
  /** 점 색. 색만으로 상태를 전하지 않도록 상태가 있으면 `statusText`도 준다. @default 'primary' */
  color?: TimelineColor;
  /** 화면 낭독기에만 읽히는 상태 문구(예: '승인', '반려'). 내용 앞에 읽힌다. */
  statusText?: string;
  /** 점 자리에 넣을 사용자 아이콘(장식으로 처리된다) */
  dot?: ReactNode;
  /** 진행 중인 항목(속 빈 점, 앞 연결선은 점선). 화면 낭독기에 '진행 중'으로 읽힌다. */
  pending?: boolean;
}

export interface TimelineProps {
  /** 항목 목록(시간 순서대로) */
  items: TimelineItem[];
  /** 배치. `left`는 날짜 열 + 내용, `alternate`는 내용이 축 양쪽으로 번갈아 놓인다. @default 'left' */
  mode?: 'left' | 'alternate';
  /** 주면 마지막에 진행 중 항목을 하나 덧붙인다(예: '팀장 승인 대기 중'). */
  pending?: ReactNode;
  /** 순서를 거꾸로(최신이 위) 표시한다. 진행 중 항목은 맨 위로 간다. @default false */
  reverse?: boolean;
  /** 목록의 접근성 이름(예: '결재 이력') */
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

const COLORS: Record<TimelineColor, string | undefined> = {
  primary: styles.primary,
  success: styles.success,
  warning: styles.warning,
  danger: styles.danger,
  gray: styles.gray,
};

/**
 * 타임라인. 처리 이력·결재 진행·배송 추적·변경 이력처럼 시간 순서로 일어난 일을 세로로 보여 준다.
 *
 * 순서 목록(`ol`)이며, 점 색은 장식이다. 상태는 `statusText`(숨은 글자)나 내용 글자로 함께 전한다.
 */
export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(function Timeline(
  { items, mode = 'left', pending, reverse = false, 'aria-label': ariaLabel, className, style },
  ref,
) {
  const all: TimelineItem[] =
    pending != null && pending !== false ? [...items, { key: '__pending', children: pending, pending: true }] : items;
  const list = reverse ? [...all].reverse() : all;
  const hasLabel = mode === 'alternate' || list.some((it) => it.label != null);

  return (
    <ol
      ref={ref}
      className={cx(styles.root, mode === 'alternate' && styles.alternate, hasLabel && styles.hasLabel, className)}
      style={style}
      aria-label={ariaLabel}
    >
      {list.map((item, i) => {
        const next = list[i + 1];
        const dashed = next != null && (next.pending || (reverse && item.pending));
        return (
          <li
            key={item.key ?? i}
            className={cx(styles.item, COLORS[item.color ?? 'primary'], item.pending && styles.pending, dashed && styles.dashed)}
          >
            {hasLabel && <div className={styles.label}>{item.label}</div>}
            <div className={styles.axis} aria-hidden="true">
              {item.dot != null ? <span className={styles.customDot}>{item.dot}</span> : <span className={styles.dot} />}
            </div>
            <div className={styles.content}>
              {item.statusText && <span className={styles.visuallyHidden}>{`${item.statusText}: `}</span>}
              {item.pending && !item.statusText && <span className={styles.visuallyHidden}>진행 중: </span>}
              {item.children}
            </div>
          </li>
        );
      })}
    </ol>
  );
});
