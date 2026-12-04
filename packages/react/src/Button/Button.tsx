import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Button.module.css';

export type ButtonType = 'default' | 'primary' | 'text' | 'link';
export type ButtonSize = 'small' | 'middle' | 'large';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** 버튼 종류. Ant Design과 같은 이름이다. @default 'default' */
  type?: ButtonType;
  /** 삭제처럼 되돌리기 어려운 동작에 쓴다. */
  danger?: boolean;
  /** 크기. 기본 크기는 화면 밀도(`data-density`)를 따른다. @default 'middle' */
  size?: ButtonSize;
  /**
   * HTML `type` 속성. 업무 화면에서 의도치 않은 폼 제출을 막기 위해 기본값이 `button`이다.
   * @default 'button'
   */
  htmlType?: 'button' | 'submit' | 'reset';
  /** 처리 중 표시. 처리 중에는 누를 수 없고 `aria-busy`가 붙는다. */
  loading?: boolean;
  /** 앞쪽 아이콘. 아이콘만 있는 버튼은 `aria-label`이 필수다. */
  icon?: ReactNode;
  /** 부모 너비를 꽉 채운다. */
  block?: boolean;
}

function Spinner() {
  return (
    <svg className={styles.spinner} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
      <path d="M14.5 8A6.5 6.5 0 0 0 8 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 버튼.
 *
 * 화면 상단 버튼 영역(조회·저장·삭제·엑셀)과 폼 안에서 쓴다.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    type = 'default',
    danger = false,
    size = 'middle',
    htmlType = 'button',
    loading = false,
    icon,
    block = false,
    disabled,
    className,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  const hasChildren = children !== undefined && children !== null && children !== false;
  const leading = loading ? <Spinner /> : icon;

  return (
    <button
      ref={ref}
      type={htmlType}
      className={cx(
        styles.root,
        type !== 'default' && styles[type],
        danger && styles.danger,
        size !== 'middle' && styles[size],
        block && styles.block,
        !hasChildren && leading != null && styles.iconOnly,
        className,
      )}
      disabled={disabled}
      // 처리 중에는 포커스를 잃지 않도록 disabled 대신 aria-disabled를 쓴다.
      aria-disabled={loading && !disabled ? true : undefined}
      aria-busy={loading || undefined}
      onClick={(event) => {
        if (loading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...rest}
    >
      {leading != null && <span className={styles.icon}>{leading}</span>}
      {hasChildren && <span>{children}</span>}
    </button>
  );
});
