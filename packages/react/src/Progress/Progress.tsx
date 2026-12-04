import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Progress.module.css';

export type ProgressStatus = 'normal' | 'success' | 'exception';

export interface ProgressProps {
  /** 진행률(0~100). 범위를 벗어나면 맞춘다. @default 0 */
  percent?: number;
  /** 상태. 주지 않으면 100%일 때 `success`, 그 밖에는 `normal`. */
  status?: ProgressStatus;
  /** 오른쪽 진행률 글자 표시 @default true */
  showInfo?: boolean;
  /** 진행률 글자 바꾸기. 문자열을 돌려주면 화면 낭독기도 그 글자를 읽는다. 예: `(p) => \`${p}건 / 100건\`` */
  format?: (percent: number) => ReactNode;
  /** 크기 @default 'default' */
  size?: 'default' | 'small';
  /** 진행 막대 이름(예: "엑셀 업로드"). 화면에 라벨이 있으면 `aria-labelledby`를 쓴다. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

const clamp = (v: number) => (Number.isFinite(v) ? Math.min(100, Math.max(0, v)) : 0);

const STATUS_TEXT: Record<ProgressStatus, string> = { normal: '', success: '완료', exception: '오류' };

/**
 * 진행 막대. 엑셀 업로드·일괄 처리처럼 오래 걸리는 작업의 진행률을 보여 준다.
 *
 * `role="progressbar"`와 `aria-valuenow`로 진행률을 알리고, 완료·오류는 색과 함께 글자·아이콘으로도 보여 준다.
 */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { percent = 0, status, showInfo = true, format, size = 'default', id, className, style, ...rest },
  ref,
) {
  const value = Math.round(clamp(percent) * 10) / 10;
  const state: ProgressStatus = status ?? (value >= 100 ? 'success' : 'normal');
  const label = STATUS_TEXT[state];
  const formatted = format?.(value);
  // 보이는 글자는 aria-hidden이므로, 문자열 format이면 그 글자를 읽어 준다.
  const shown = typeof formatted === 'string' || typeof formatted === 'number' ? String(formatted) : `${value}%`;
  const valueText = label ? `${label} ${shown}` : shown;

  return (
    <div
      ref={ref}
      id={id}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={valueText}
      aria-label={rest['aria-label']}
      aria-labelledby={rest['aria-labelledby']}
      className={cx(styles.root, size === 'small' && styles.small, state === 'success' && styles.success, state === 'exception' && styles.exception, className)}
      style={style}
    >
      <div className={styles.track}>
        <div className={styles.bar} style={{ width: `${value}%` }} />
      </div>
      {showInfo && (
        <span className={styles.info} aria-hidden="true">
          {format ? (
            formatted
          ) : state === 'normal' ? (
            `${value}%`
          ) : (
            <>
              <StatusIcon status={state} />
              {label}
            </>
          )}
        </span>
      )}
    </div>
  );
});

function StatusIcon({ status }: { status: ProgressStatus }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false" className={styles.icon}>
      {status === 'success' ? (
        <path d="m2.5 6.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M3 3l6 6M9 3 3 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}
