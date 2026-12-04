import { forwardRef, type CSSProperties, type ReactNode, type Ref } from 'react';
import { cx } from '../utils/cx';
import styles from './Divider.module.css';

export interface DividerProps {
  /** 방향. `vertical`은 버튼·링크 사이에 끼우는 세로 줄이다. @default 'horizontal' */
  type?: 'horizontal' | 'vertical';
  /** 가로 구분선 가운데 글자 위치. @default 'center' */
  orientation?: 'left' | 'center';
  /** 점선 */
  dashed?: boolean;
  /**
   * 가로 구분선에 넣을 글자. 글자가 있으면 줄은 장식으로 숨기고 글자만 읽힌다.
   * 영역 제목이면 `<h3>` 같은 제목 요소를 넣는다.
   */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * 구분선. 폼 영역을 나누거나(글자 포함), 버튼 묶음 사이에 세로 줄을 넣는다.
 */
export const Divider = forwardRef<HTMLElement, DividerProps>(function Divider(
  { type = 'horizontal', orientation = 'center', dashed = false, children, className, style },
  ref,
) {
  if (type === 'vertical') {
    return (
      <span
        ref={ref as Ref<HTMLSpanElement>}
        role="separator"
        aria-orientation="vertical"
        className={cx(styles.vertical, dashed && styles.dashed, className)}
        style={style}
      />
    );
  }
  if (children == null) {
    return <div ref={ref as Ref<HTMLDivElement>} role="separator" className={cx(styles.horizontal, dashed && styles.dashed, className)} style={style} />;
  }
  // 글자가 있으면 separator 역할을 주지 않는다(separator의 자식은 화면 낭독기가 읽지 않는다).
  return (
    <div ref={ref as Ref<HTMLDivElement>} className={cx(styles.withText, orientation === 'left' && styles.left, dashed && styles.dashed, className)} style={style}>
      <span className={styles.text}>{children}</span>
    </div>
  );
});
