import { forwardRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Alert.module.css';

export type AlertType = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** 종류. @default 'info' */
  type?: AlertType;
  /** 제목(한 줄 요약) */
  title?: ReactNode;
  /** 자세한 설명 */
  description?: ReactNode;
  /** 앞 아이콘. 색만으로 종류를 구분하지 않도록 기본으로 보인다. @default true */
  showIcon?: boolean;
  /** 닫기 버튼을 보인다. */
  closable?: boolean;
  /** 닫기 버튼을 누를 때. `e.preventDefault()`를 부르면 닫히지 않는다. */
  onClose?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** 닫기 버튼 이름. @default '안내 닫기' */
  closeLabel?: string;
  /** 오른쪽 동작 영역(버튼 등) */
  action?: ReactNode;
  /**
   * 화면에 나타날 때 화면 낭독기가 바로 읽게 한다.
   * `error`·`warning`은 `role="alert"`(즉시), 나머지는 `role="status"`(하던 말을 마치고)로 알린다.
   * 처음부터 화면에 있던 안내는 끄고 둔다(기본). 저장 실패처럼 동작 결과로 나타날 때만 켠다.
   * @default false
   */
  live?: boolean;
}

/**
 * 화면 안에 고정으로 보이는 안내 상자. 예: 마감 안내, 입력 주의 사항, 저장 실패 사유.
 * 잠깐 떴다 사라지는 처리 결과는 Toast를 쓴다.
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { type = 'info', title, description, showIcon = true, closable = false, onClose, closeLabel = '안내 닫기', action, live = false, className, children, ...rest },
  ref,
) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  const role = live ? (type === 'error' || type === 'warning' ? 'alert' : 'status') : undefined;
  const body = description ?? children;

  return (
    <div ref={ref} role={role} className={cx(styles.root, styles[type], body != null && title != null && styles.withDescription, className)} {...rest}>
      {showIcon && <AlertIcon type={type} />}
      <div className={styles.content}>
        {title != null && <div className={styles.title}>{title}</div>}
        {body != null && <div className={styles.description}>{body}</div>}
      </div>
      {action != null && <div className={styles.action}>{action}</div>}
      {closable && (
        <button
          type="button"
          className={styles.close}
          aria-label={closeLabel}
          onClick={(e) => {
            onClose?.(e);
            if (!e.defaultPrevented) setClosed(true);
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
            <path d="m1.5 1.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
});

const typeName: Record<AlertType, string> = { info: '안내', success: '완료', warning: '주의', error: '오류' };

/** 아이콘은 종류 이름을 화면 낭독기에 알린다(색만으로 구분하지 않게). */
function AlertIcon({ type }: { type: AlertType }) {
  const mark = {
    success: <path d="m4.5 8.2 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
    error: <path d="m5.5 5.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />,
    warning: <path d="M8 4.5v4.2M8 11.2v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
    info: <path d="M8 7.3v4.2M8 4.8v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
  }[type];
  return (
    <span className={styles.icon}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.14" />
        {mark}
      </svg>
      <span className={styles.srOnly}>{typeName[type]}: </span>
    </span>
  );
}
