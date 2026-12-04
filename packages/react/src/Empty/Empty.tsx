import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Empty.module.css';

export interface EmptyProps {
  /** 안내 글. @default '데이터가 없습니다.' */
  description?: ReactNode;
  /** 그림. `null`이면 그림 없이 글만 보인다. 기본은 빈 상자 그림(장식). */
  image?: ReactNode;
  /** 크기. `small`은 그리드·선택 목록 안처럼 좁은 곳에 쓴다. @default 'default' */
  size?: 'default' | 'small';
  /** 아래 동작 영역(예: 등록 버튼) */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * 빈 상태 안내. 조회 결과가 없을 때, 아직 등록한 항목이 없을 때 쓴다.
 */
export const Empty = forwardRef<HTMLDivElement, EmptyProps>(function Empty(
  { description = '데이터가 없습니다.', image, size = 'default', children, className, style },
  ref,
) {
  const picture = image === undefined ? <EmptyImage /> : image;
  return (
    <div ref={ref} className={cx(styles.root, size === 'small' && styles.small, className)} style={style}>
      {picture != null && <div className={styles.image}>{picture}</div>}
      {description != null && <div className={styles.description}>{description}</div>}
      {children != null && <div className={styles.footer}>{children}</div>}
    </div>
  );
});

function EmptyImage() {
  return (
    <svg width="64" height="40" viewBox="0 0 64 40" aria-hidden="true" focusable="false">
      <ellipse cx="32" cy="35" rx="28" ry="4" fill="currentColor" opacity="0.08" />
      <path d="M10 14 20 4h24l10 10v18a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 14h13a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3h13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
