import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Badge.module.css';

export interface BadgeProps {
  /** 숫자. `overflowCount`를 넘으면 `99+`처럼 줄인다. */
  count?: number;
  /** 넘으면 `+`로 줄이는 기준. @default 99 */
  overflowCount?: number;
  /** 숫자 없이 점만 보인다. */
  dot?: boolean;
  /** 0도 보인다. @default false */
  showZero?: boolean;
  /** 색. @default 'danger' */
  color?: 'danger' | 'primary' | 'default';
  /**
   * 화면 낭독기가 읽을 내용. 예: `"새 알림 3건"`.
   * 주지 않으면 숫자만 읽고(`3`), 점(`dot`)은 읽지 않는다.
   * 배지를 버튼에 붙일 때는 버튼의 `aria-label`에 개수를 넣고 여기는 `""`로 두는 편이 낫다(버튼 이름으로 함께 읽힌다).
   */
  label?: string;
  /** 배지를 붙일 대상(아이콘 버튼 등). 없으면 배지만 줄 안에 보인다. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * 개수·새 소식 표시. 아이콘 버튼 오른쪽 위에 붙이거나, 탭·메뉴 글자 옆에 단독으로 둔다.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { count, overflowCount = 99, dot = false, showZero = false, color = 'danger', label, children, className, style },
  ref,
) {
  const hasCount = count !== undefined && (count > 0 || showZero);
  const show = dot || hasCount;
  const text = hasCount ? (count! > overflowCount ? `${overflowCount}+` : String(count)) : '';
  const spoken = label ?? (dot ? '' : text);

  const badge = show ? (
    <>
      <span className={cx(styles.badge, styles[color], dot ? styles.dot : styles.count, children != null && styles.attached)} aria-hidden="true">
        {dot ? null : text}
      </span>
      {spoken && <span className={styles.srOnly}>{spoken}</span>}
    </>
  ) : null;

  return (
    <span ref={ref} className={cx(styles.root, className)} style={style}>
      {children}
      {badge}
    </span>
  );
});
