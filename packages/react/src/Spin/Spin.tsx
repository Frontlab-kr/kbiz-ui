import { forwardRef, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Spin.module.css';

export interface SpinProps {
  /** 불러오는 중인지 @default true */
  spinning?: boolean;
  /** 크기 @default 'middle' */
  size?: 'small' | 'middle' | 'large';
  /** 아이콘 아래에 보일 안내 글자. 없으면 "불러오는 중"을 화면 낭독기에만 읽어 준다. */
  tip?: ReactNode;
  /** 이 시간(ms)보다 짧게 끝나면 표시하지 않는다. 빠른 응답에서 깜박임을 막는다. @default 0 */
  delay?: number;
  /** 감쌀 내용. 주면 내용 위에 덮어 표시하고 내용 영역에 `aria-busy`를 단다. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/** delay가 지나야 true가 된다. 끝나면 바로 false. */
function useDelayed(on: boolean, delay: number): boolean {
  const [shown, setShown] = useState(on && delay <= 0);
  useEffect(() => {
    if (!on) {
      setShown(false);
      return;
    }
    if (delay <= 0) {
      setShown(true);
      return;
    }
    const t = setTimeout(() => setShown(true), delay);
    return () => clearTimeout(t);
  }, [on, delay]);
  return on && shown;
}

function Indicator({ size, tip }: { size: SpinProps['size']; tip?: ReactNode }) {
  return (
    <span role="status" className={cx(styles.indicator, size === 'small' && styles.small, size === 'large' && styles.large)}>
      <span className={styles.icon} aria-hidden="true" />
      {tip != null ? <span className={styles.tip}>{tip}</span> : <span className={styles.visuallyHidden}>불러오는 중</span>}
    </span>
  );
}

/**
 * 불러오는 중 표시. 혼자 쓰면 아이콘만, 내용을 감싸면 내용 위에 덮어 표시한다.
 *
 * 표시되는 동안 `role="status"`로 "불러오는 중"을 알린다. 움직임 줄이기 설정에서는 회전을 멈춘다.
 * 그리드 자체 로딩은 DataGrid의 `loading`을 쓴다.
 */
export const Spin = forwardRef<HTMLDivElement, SpinProps>(function Spin(
  { spinning = true, size = 'middle', tip, delay = 0, children, className, style },
  ref,
) {
  const shown = useDelayed(spinning, delay);

  if (children === undefined) {
    if (!shown) return null;
    return (
      <div ref={ref} className={cx(styles.standalone, className)} style={style}>
        <Indicator size={size} tip={tip} />
      </div>
    );
  }

  return (
    <div ref={ref} className={cx(styles.container, className)} style={style}>
      <div className={shown ? styles.blurred : undefined} aria-busy={shown || undefined}>
        {children}
      </div>
      {shown && (
        <div className={styles.overlay}>
          <Indicator size={size} tip={tip} />
        </div>
      )}
    </div>
  );
});

export interface SkeletonProps {
  /** 불러오는 중인지. `false`면 `children`을 그린다. @default true */
  loading?: boolean;
  /** 제목 막대 표시 @default true */
  title?: boolean;
  /** 본문 줄 수 @default 3 */
  rows?: number;
  /** 반짝이는 애니메이션 @default true */
  active?: boolean;
  /** 다 불러온 뒤 보여 줄 내용 */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * 내용 자리 표시. 상세 영역처럼 모양이 정해진 곳을 불러오는 동안 회색 막대로 자리를 잡아 둔다.
 *
 * 막대는 화면 낭독기에서 숨기고 "불러오는 중"만 읽어 준다.
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { loading = true, title = true, rows = 3, active = true, children, className, style },
  ref,
) {
  if (!loading) return <>{children}</>;
  const count = Math.max(0, Math.floor(rows));
  return (
    <div ref={ref} className={cx(styles.skeleton, active && styles.active, className)} style={style} aria-busy="true">
      <span role="status" className={styles.visuallyHidden}>
        불러오는 중
      </span>
      <div aria-hidden="true">
        {title && <div className={cx(styles.bar, styles.titleBar)} />}
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className={styles.bar} style={i === count - 1 && count > 1 ? { width: '60%' } : undefined} />
        ))}
      </div>
    </div>
  );
});
