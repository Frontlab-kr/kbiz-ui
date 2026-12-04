import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react';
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
  /**
   * 주면 `<a>`로 그린다(화면 이동). 이때 ref는 `<a>` 요소를 가리킨다.
   * 비활성이면 링크를 없애고 `aria-disabled`를 붙인다.
   */
  href?: string;
  /** `href`가 있을 때 링크를 여는 곳. 예: `_blank` */
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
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
    href,
    target,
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

  const classes = cx(
    styles.root,
    type !== 'default' && styles[type],
    danger && styles.danger,
    size !== 'middle' && styles[size],
    block && styles.block,
    !hasChildren && leading != null && styles.iconOnly,
    className,
  );
  const content = (
    <>
      {leading != null && <span className={styles.icon}>{leading}</span>}
      {hasChildren && <span>{children}</span>}
    </>
  );

  if (href !== undefined) {
    const inactive = disabled || loading;
    const anchorRest = rest as unknown as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        {...anchorRest}
        ref={ref as unknown as Ref<HTMLAnchorElement>}
        className={classes}
        href={inactive ? undefined : href}
        target={inactive ? undefined : target}
        rel={target === '_blank' ? (anchorRest.rel ?? 'noopener noreferrer') : anchorRest.rel}
        // href가 없는 a는 링크 역할을 잃으므로 비활성일 때도 link 역할과 포커스를 유지한다.
        role={inactive ? 'link' : undefined}
        tabIndex={inactive ? 0 : anchorRest.tabIndex}
        aria-disabled={inactive || undefined}
        aria-busy={loading || undefined}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (inactive) {
            event.preventDefault();
            return;
          }
          (onClick as unknown as ((e: MouseEvent<HTMLAnchorElement>) => void) | undefined)?.(event);
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={htmlType}
      className={classes}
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
      {content}
    </button>
  );
});
