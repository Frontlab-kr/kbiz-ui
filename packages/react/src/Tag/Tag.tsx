import { forwardRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Tag.module.css';

export type TagColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger' | 'error';

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** 색. `error`는 `danger`와 같다. 글자와 배경은 명도 대비 4.5:1 이상이다. @default 'default' */
  color?: TagColor;
  /** 글자 앞 아이콘 */
  icon?: ReactNode;
  /** 삭제(×) 버튼을 보인다. */
  closable?: boolean;
  /**
   * 삭제 버튼을 누를 때. `e.preventDefault()`를 부르면 태그가 사라지지 않는다.
   * 삭제 후 포커스는 사라지므로, 목록에서 지울 때는 다음 태그나 입력으로 포커스를 옮겨 주는 것이 좋다.
   */
  onClose?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** 삭제 버튼의 이름. 기본은 글자가 문자열이면 `"<글자> 삭제"`, 아니면 `"삭제"`. */
  closeLabel?: string;
  /** 보임 여부(제어). 주지 않으면 삭제 버튼을 누를 때 스스로 사라진다. */
  visible?: boolean;
  children?: ReactNode;
}

/**
 * 상태·분류를 짧게 보여 주는 꼬리표. 예: 거래 상태(정상·중지), 거래처 구분, 선택한 조건.
 * 색만으로 뜻을 전하지 않도록 글자를 반드시 넣는다.
 */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { color = 'default', icon, closable = false, onClose, closeLabel, visible, children, className, ...rest },
  ref,
) {
  const [hidden, setHidden] = useState(false);
  if (visible === false || (visible === undefined && hidden)) return null;

  const tone = color === 'error' ? 'danger' : color;
  const label = closeLabel ?? (typeof children === 'string' || typeof children === 'number' ? `${children} 삭제` : '삭제');

  return (
    <span ref={ref} className={cx(styles.root, styles[tone], className)} {...rest}>
      {icon != null && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
      {closable && (
        <button
          type="button"
          className={styles.close}
          aria-label={label}
          onClick={(e) => {
            onClose?.(e);
            if (!e.defaultPrevented && visible === undefined) setHidden(true);
          }}
        >
          <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
            <path d="m1.5 1.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  );
});
